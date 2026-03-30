const axios = require("axios");
const path = require("path");
const {
  createOrder,
  getPaymentStatus,
} = require("../services/cashfreeService");
const Payment = require("../models/paymentModel");
const { connectPromise } = require("../../expenseBackendMongo/dbconnection");

exports.getPaymentPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../views/index.html"));
};

exports.processPayment = async (req, res) => {
                                                                                                                     
  const orderId = "ORDER-" + Date.now();
  const orderAmount = 2000;
  const orderCurrency = "INR";
  const customerID = "1";
  const customerPhone = "9999999999";

  try {
    // Ensure DB is connected before writing (prevents buffering-timeout errors).
    await connectPromise;

    //* Create an order in Cashfree and get the payment session ID
    const paymentSessionId = await createOrder(
      orderId,
      orderAmount,
      orderCurrency,
      customerID,
      customerPhone,
    );

    if (!paymentSessionId) {
      return res.status(502).json({ message: "Cashfree order creation failed" });
    }

    //* Save payment details to the database
    await Payment.create({
      orderId,
      paymentSessionId,
      orderAmount,
      orderCurrency,
      paymentStatus: "Pending",
    });

    res.json({ paymentSessionId, orderId });
  } catch (error) {
    console.error("Error processing payment:", error);
    res.status(500).json({ message: "Error processing payment" });
  }
};

exports.getPaymentStatus = async (req, res) => {
  // Route is declared as /payment-status/:paymentSessionId but the UI passes `order_id`.
  // We treat the path param as `orderId` for Cashfree lookup and DB update.
  const orderId = req.params.paymentSessionId;

  try {
    // Ensure DB is connected before reading/updating.
    await connectPromise;

    const orderStatus = await getPaymentStatus(orderId);
    console.log("Order Status:", orderStatus);
    // Update payment status in the database
    const order = await Payment.findOne({ orderId });
    console.log("Order Found:", order);

    if (!order) {
      return res.status(404).json({ message: "Payment record not found" });
    }
    // Update the order's status
    
    order.paymentStatus = orderStatus;
    console.log("Updated Order:", order);
    await order.save();
     res.json({orderStatus})
   
  } catch (error) {
    console.log("Error fetching payment status:", error);
    res.status(500).json({ message: error?.message || "Error fetching payment status" });
  }
};  