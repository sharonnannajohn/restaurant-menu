
const orderService = require("../services/orderService");

async function registerCustomer(req, res, next) {
    try {
        const data = await orderService.createCustomer(req.body);

        res.status(201).json({
            success: true,
            message: "Customer registered successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

async function getCustomer(req, res, next) {
    try {
        const data = await orderService.getCustomerById(req.params.id);

        res.status(200).json({
            success: true,
            message: "Customer fetched successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    registerCustomer,
    getCustomer
};
    