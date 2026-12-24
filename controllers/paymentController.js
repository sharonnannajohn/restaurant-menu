const paymentService=require("../services/paymentService.js");

async function createPayment(req,res,next){
    try{
        let payment= await paymentService.processPayment(req.body);
        res.status(201).json(
        {   message: "Payment processed successfully",
            data:payment
        });
    }
    catch(error){
        next(error);
    }
}

async function getPaymentsByOrderId(req, res, next){
    try{
        const orderID=req.params.orderId;
        const paymentsById=await paymentService.getPaymentsByOrderId(orderID);
        res.status(200).json({
            message: "Payments retrieved successfully",
            data : paymentsById
        });
    }
    catch(error){
        next(error)
    }
}

module.exports={createPayment,getPaymentsByOrderId}
