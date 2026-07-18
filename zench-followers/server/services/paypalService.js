const axios = require("axios");

// Get PayPal Access Token
const getAccessToken = async () => {

    try {

        const auth = Buffer.from(
            `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
        ).toString("base64");

        const response = await axios({

            url: process.env.PAYPAL_MODE === "live"
                ? "https://api-m.paypal.com/v1/oauth2/token"
                : "https://api-m.sandbox.paypal.com/v1/oauth2/token",

            method: "post",

            headers: {

                Authorization: `Basic ${auth}`,

                "Content-Type": "application/x-www-form-urlencoded"

            },

            data: "grant_type=client_credentials"

        });

        return response.data.access_token;

    } catch (error) {

        console.error("PayPal Access Token Error");

        throw error;

    }

};

// Create PayPal Order
const createOrder = async (amount, currency = "USD") => {

    try {

        const accessToken = await getAccessToken();

        const response = await axios({

            url: process.env.PAYPAL_MODE === "live"
                ? "https://api-m.paypal.com/v2/checkout/orders"
                : "https://api-m.sandbox.paypal.com/v2/checkout/orders",

            method: "post",

            headers: {

                Authorization: `Bearer ${accessToken}`,

                "Content-Type": "application/json"

            },

            data: {

                intent: "CAPTURE",

                purchase_units: [

                    {

                        amount: {

                            currency_code: currency,

                            value: amount

                        }

                    }

                ]

            }

        });

        return response.data;

    } catch (error) {

        console.error("Create Order Error");

        throw error;

    }

};

// Capture Payment
const captureOrder = async (orderId) => {

    try {

        const accessToken = await getAccessToken();

        const response = await axios({

            url: process.env.PAYPAL_MODE === "live"
                ? `https://api-m.paypal.com/v2/checkout/orders/${orderId}/capture`
                : `https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderId}/capture`,

            method: "post",

            headers: {

                Authorization: `Bearer ${accessToken}`,

                "Content-Type": "application/json"

            }

        });

        return response.data;

    } catch (error) {

        console.error("Capture Payment Error");

        throw error;

    }

};

// Get Order Details
const getOrder = async (orderId) => {

    try {

        const accessToken = await getAccessToken();

        const response = await axios({

            url: process.env.PAYPAL_MODE === "live"
                ? `https://api-m.paypal.com/v2/checkout/orders/${orderId}`
                : `https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderId}`,

            method: "get",

            headers: {

                Authorization: `Bearer ${accessToken}`

            }

        });

        return response.data;

    } catch (error) {

        console.error("Get Order Error");

        throw error;

    }

};

module.exports = {

    getAccessToken,

    createOrder,

    captureOrder,

    getOrder

};