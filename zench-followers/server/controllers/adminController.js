const User = require("../models/User");
const Order = require("../models/Order");
const Payment = require("../models/Payment");

const dashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalOrders = await Order.countDocuments();

        const totalPayments = await Payment.countDocuments();

        res.json({

            success: true,

            totalUsers,

            totalOrders,

            totalPayments

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    dashboard

};