const paymentController=require("../controllers/paymentController");

const express=require("express");
const router=express.Router()

router.post("/",paymentController.createPayment)
router.get("/order/:orderId",paymentController.getPaymentsByOrderId)

module.exports=router;