const orderService = require("../services/orderService");

async function createOrder(req, res, next) {
    try {
        const data = await orderService.placeOrder(req.body);

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

module.exports = { createOrder };