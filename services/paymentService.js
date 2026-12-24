const fs=require('fs/promises');
const emitter=require("../utils/eventEmitter.js");
const path=require('path');
const PAYMENTS_PATH=path.join(__dirname,"../data/payments.json");
const ORDERS_PATH=path.join(__dirname,"../data/orders.json");

async function readJSONArray(filePath){
    try{
        const data=await fs.readFile(filePath,"utf8");
        if(data.trim()){
            return JSON.parse(data)
        }
        return []
    }
    catch(err){
        if(err.code=== "ENOENT"){
            return []
        }
        throw err;
    }  
}

function nextPaymentId(payments){
    const maxNum=payments.reduce((max,curr)=>{
        const currentNum= Number(curr.paymentId.slice(1));
        return Math.max(currentNum,max)
    },100);
    let nextID=`P${maxNum+1}`;
    return nextID;
}

async function processPayment(paymentData){
    const [payments,orders]= await Promise.all([readJSONArray(PAYMENTS_PATH),readJSONArray(ORDERS_PATH)]);
    const order=orders.find((order)=> order.orderId===paymentData.orderId)
    if(!order){
        const error=new Error("Order Not Found");
        error.statusCode=404;
        throw error;

    }
    if (order.orderStatus==="Cancelled"){
        const error=new Error("Cannot process payment for a cancelled order");
        error.statusCode=400;
        throw error;
    }
    if(order.totalAmount!==paymentData.amount){
        const error=new Error("Payment amount does not match order total");
        error.statusCode=400;
        throw error;
    }
    if(!["UPI","Cash","Card"].includes(paymentData.method)){
        const error=new Error("Invalid Payment Method");
        error.statusCode=400;
        throw error;
    }
    const status=process.env.PAYMENT_SIMULATION_RESULT || "Success";
    const payment={
        paymentId:nextPaymentId(payments),
        orderId: order.orderId,
        amount: order.totalAmount,
        method: paymentData.method,
        status: status
    }
    payments.push(payment);
    await fs.writeFile(PAYMENTS_PATH, JSON.stringify(payments,null,2), "utf8");
    if (status === "Success" ){
        emitter.emit("paymentCompleted",payment)
    }
    return payment; //we are returning since the controller will need the object to send the API response 
}


async function getPaymentsByOrderId(orderId){
    const payments=await readJSONArray(PAYMENTS_PATH);
    const paymentsById = payments.filter (element=>
        element.orderId===orderId
    );
    return paymentsById;
}

module.exports={processPayment,getPaymentsByOrderId}