// =====================================
// Zench Followers - Order Routes
// =====================================


const express = require("express");

const router = express.Router();


const {

    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus

} = require("../controllers/orderController");



const { protect, admin } = require("../middleware/authMiddleware");





// Customer create order

router.post(

    "/",

    protect,

    createOrder

);






// Customer view own orders

router.get(

    "/my-orders",

    protect,

    getMyOrders

);






// Admin view all orders

router.get(

    "/all",

    protect,

    admin,

    getAllOrders

);






// Admin update order status

router.put(

    "/:id/status",

    protect,

    admin,

    updateOrderStatus

);





module.exports = router;