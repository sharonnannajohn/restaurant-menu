
const fs = require("fs/promises");
const path = require("path");

const emitter = require("../utils/eventEmitter");
const { readJsonArray } = require("./pricingService");

const ORDERS_PATH = path.join(__dirname, "../data/orders.json");

// Allowed order status transitions
const statusTransitions = {
    Pending: ["Confirmed", "Cancelled"],
    Confirmed: ["Preparing", "Cancelled"],
    Preparing: ["Ready", "Cancelled"],
    Ready: ["OutForDelivery", "Cancelled"],
    OutForDelivery: ["Delivered"],
    Delivered: [],
    Cancelled: []
};

// Get all orders
async function getAllOrders() {
    return await readJsonArray(ORDERS_PATH);
}

// Get order by ID
async function getOrderById(orderId) {
    const orders = await readJsonArray(ORDERS_PATH);

    const order = orders.find(
        (o) => o.orderId === orderId
    );

    if (!order) {
        const err = new Error("Order not found");
        err.statusCode = 404;
        throw err;
    }

    return order;
}

// Get orders by customer ID
async function getOrdersByCustomer(customerId) {
    const orders = await readJsonArray(ORDERS_PATH);

    const customerOrders = orders.filter(
        (o) => o.customerId === customerId
    );

    return customerOrders;
}

// Update order status
async function updateOrderStatus(orderId, newStatus) {
    const orders = await readJsonArray(ORDERS_PATH);

    const orderIndex = orders.findIndex(
        (o) => o.orderId === orderId
    );

    if (orderIndex === -1) {
        const err = new Error("Order not found");
        err.statusCode = 404;
        throw err;
    }

    const order = orders[orderIndex];

    // Check whether the new status is valid
    if (!statusTransitions.hasOwnProperty(newStatus)) {
        const err = new Error("Invalid order status");
        err.statusCode = 400;
        throw err;
    }

    // Check whether the transition is allowed
    const allowedStatuses = statusTransitions[order.orderStatus];

    if (!allowedStatuses || !allowedStatuses.includes(newStatus)) {
        const err = new Error(
            `Cannot change order status from ${order.orderStatus} to ${newStatus}`
        );
        err.statusCode = 400;
        throw err;
    }

    const oldStatus = order.orderStatus;

    order.orderStatus = newStatus;

    await fs.writeFile(
        ORDERS_PATH,
        JSON.stringify(orders, null, 2)
    );

    // Emit order status update event
    emitter.emit("orderStatusUpdated", {
        orderId: order.orderId,
        oldStatus,
        newStatus
    });

    return order;
}

module.exports = {
    getAllOrders,
    getOrderById,
    getOrdersByCustomer,
    updateOrderStatus
};
