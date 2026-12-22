
const fs = require("fs/promises");
const path = require("path");

const emitter = require("../utils/eventEmitter");

const {
    readJsonArray,
    buildPricedItems
} = require("./pricingService");

const CUSTOMERS_PATH = path.join(__dirname, "../data/customers.json");
const RESTAURANTS_PATH = path.join(__dirname, "../data/restaurants.json");
const ORDERS_PATH = path.join(__dirname, "../data/orders.json");

function nextId(records, key, prefix) {
    const maxNum = records.reduce((max, rec) => {
        const match = String(rec[key] || "").match(
            new RegExp(`^${prefix}(\\d+)$`)
        );

        return match ? Math.max(max, Number(match[1])) : max;
    }, 100);

    return `${prefix}${maxNum + 1}`;
}

async function createCustomer(payload) {
    const { name, phone, email, deliveryAddress } = payload;

    if (!name || !phone || !email || !deliveryAddress) {
        const err = new Error("All customer fields are required");
        err.statusCode = 400;
        throw err;
    }

    const customers = await readJsonArray(CUSTOMERS_PATH);

    const customer = {
        customerId: nextId(customers, "customerId", "C"),
        name,
        phone,
        email,
        deliveryAddress
    };

    customers.push(customer);

    await fs.writeFile(
        CUSTOMERS_PATH,
        JSON.stringify(customers, null, 2)
    );

    return customer;
}

async function getCustomerById(customerId) {
    const customers = await readJsonArray(CUSTOMERS_PATH);

    const customer = customers.find(
        (c) => c.customerId === customerId
    );

    if (!customer) {
        const err = new Error("Customer not found");
        err.statusCode = 404;
        throw err;
    }

    return customer;
}

async function placeOrder(payload) {
    const { customerId, restaurantId, items } = payload;

    const [customers, restaurants, orders] = await Promise.all([
        readJsonArray(CUSTOMERS_PATH),
        readJsonArray(RESTAURANTS_PATH),
        readJsonArray(ORDERS_PATH)
    ]);

    if (!customers.some((c) => c.customerId === customerId)) {
        const err = new Error("Customer not found");
        err.statusCode = 404;
        throw err;
    }

    if (!restaurants.some((r) => r.restaurantId === restaurantId)) {
        const err = new Error("Restaurant not found");
        err.statusCode = 404;
        throw err;
    }

    const { pricedItems, totalAmount } =
        await buildPricedItems(restaurantId, items);

    const order = {
        orderId: nextId(orders, "orderId", "O"),
        customerId,
        restaurantId,
        items: pricedItems,
        totalAmount,
        orderStatus: "Pending",
        createdAt: new Date().toISOString()
    };

    orders.push(order);

    await fs.writeFile(
        ORDERS_PATH,
        JSON.stringify(orders, null, 2)
    );

    emitter.emit("orderPlaced", order);

    return order;
}

module.exports = {
    createCustomer,
    getCustomerById,
    placeOrder
};
