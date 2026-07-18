const axios = require("axios");

const API_URL = process.env.MARKETERUM_API_URL;
const API_KEY = process.env.MARKETERUM_API_KEY;

// Make request to Marketerum API
const request = async (data) => {
    try {

        const params = new URLSearchParams();

        params.append("key", API_KEY);

        Object.keys(data).forEach((key) => {
            params.append(key, data[key]);
        });

        const response = await axios.post(
            API_URL,
            params.toString(),
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        return response.data;

    } catch (error) {

        console.error("Marketerum API Error:", error.response?.data || error.message);

        throw error;

    }
};

// ===============================
// Get All Services
// ===============================

const getServices = async () => {

    return await request({

        action: "services"

    });

};

// ===============================
// Get Provider Balance
// ===============================

const getBalance = async () => {

    return await request({

        action: "balance"

    });

};

// ===============================
// Create New Order
// ===============================

const createOrder = async ({
    service,
    link,
    quantity,
    runs,
    interval,
    comments,
    usernames,
    hashtags,
    username,
    media
}) => {

    return await request({

        action: "add",

        service,

        link,

        quantity,

        runs,

        interval,

        comments,

        usernames,

        hashtags,

        username,

        media

    });

};

// ===============================
// Get Order Status
// ===============================

const getOrderStatus = async (orderId) => {

    return await request({

        action: "status",

        order: orderId

    });

};

// ===============================
// Get Multiple Order Statuses
// ===============================

const getMultipleStatus = async (orders) => {

    return await request({

        action: "status",

        orders: orders.join(",")

    });

};

// ===============================
// Cancel Orders
// ===============================

const cancelOrders = async (orders) => {

    return await request({

        action: "cancel",

        orders: orders.join(",")

    });

};

// ===============================
// Refill Order
// ===============================

const refillOrder = async (orderId) => {

    return await request({

        action: "refill",

        order: orderId

    });

};

// ===============================
// Refill Multiple Orders
// ===============================

const refillMultiple = async (orders) => {

    return await request({

        action: "refill",

        orders: orders.join(",")

    });

};

// ===============================
// Check Refill Status
// ===============================

const refillStatus = async (refillId) => {

    return await request({

        action: "refill_status",

        refill: refillId

    });

};

// ===============================
// Check Multiple Refill Statuses
// ===============================

const refillStatuses = async (refillIds) => {

    return await request({

        action: "refill_status",

        refills: refillIds.join(",")

    });

};

module.exports = {

    getServices,

    getBalance,

    createOrder,

    getOrderStatus,

    getMultipleStatus,

    cancelOrders,

    refillOrder,

    refillMultiple,

    refillStatus,

    refillStatuses

};