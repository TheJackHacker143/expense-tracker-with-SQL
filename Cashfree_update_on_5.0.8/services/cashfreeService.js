// Import Cashfree payment gateway class and environment constants (Sandbox/Production)
const { Cashfree, CFEnvironment } = require("cashfree-pg");

// Create a Cashfree instance using SANDBOX environment and your Test API keys
// SANDBOX = testing mode (real money nahi katega)
const cashfree = new Cashfree(
  CFEnvironment.SANDBOX,
  "TEST430329ae80e0f32e41a393d78b923034",   // App ID (Public key)
  "TESTaf195616268bd6202eeb3bf8dc458956e7192a85"  // Secret Key (Private key)
);

// Function to create a new payment order in Cashfree
exports.createOrder = async (
  orderId,
  orderAmount,
  orderCurrency = "IND",
  customerID,
  customerPhone
) => {
  try {

    // Create expiry time = current time + 1 hour
    const expiryDate = new Date(Date.now() + 60 * 60 * 1000);

    // Convert date into ISO format (Cashfree requires this format)
    const formattedExpiryDate = expiryDate.toISOString();

    // This object contains all order details that will be sent to Cashfree
    const request = {
      order_amount: orderAmount,  // Total payment amount
      order_currency: orderCurrency, // Currency type (should be INR not IND)
      order_id: orderId,  // Unique order ID from your system
      
      // Customer details required by Cashfree
      customer_details: {
        customer_id: customerID,  
        customer_phone: customerPhone,
      },

      // Extra order settings
      order_meta: {

        // After payment, user will be redirected to this URL
        // {order_id} will be replaced automatically
        // Must be an absolute URL that Cashfree can redirect to.
        "return_url":
          "http://127.0.0.1:5500/Cashfree_update_on_5.0.8/views/paymentsuccess.html?order_id={order_id}",

        // Allowed payment methods:
        // ccc = credit card
        // upi = UPI
        // nb = net banking
        payment_methods: "ccc, upi, nb"
      },

      // Set order expiry time (after this payment link will not work)
      order_expiry_time: formattedExpiryDate,
    };

    // Send order creation request to Cashfree server
    const response = await cashfree.PGCreateOrder(request);

    // Return payment_session_id (used on frontend to open payment page)
    return response.data.payment_session_id;

  } catch (error) {
    console.error("Error creating order:", error.message);
  }
};


// Function to check payment status using orderId
exports.getPaymentStatus = async (orderId) => {
  try {

    // Fetch all payment transactions related to this order
    const response = await cashfree.PGOrderFetchPayments(orderId);

    console.log("Response from Cashfree:", response);

    // Get transaction list from response
    let getOrderResponse = response.data;

    let orderStatus;

    // If any transaction has SUCCESS status
    if (
      getOrderResponse.filter(
        (transaction) => transaction.payment_status === "SUCCESS"
      ).length > 0
    ) {
      orderStatus = "Success";

    // If any transaction is still PENDING
    } else if (
      getOrderResponse.filter(
        (transaction) => transaction.payment_status === "PENDING"
      ).length > 0
    ) {
      orderStatus = "Pending";

    // Otherwise payment failed
    } else {
      orderStatus = "Failure";
    }

    return orderStatus;

  } catch (error) {
    console.error("Error fetching order status:", error.message);
  }
};