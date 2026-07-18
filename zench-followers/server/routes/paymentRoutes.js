// =====================================
// Zench Followers - Payment Routes
// =====================================


const express = require("express");

const router = express.Router();



const {

    createPaypalOrder,
    capturePaypalOrder

} = require("../controllers/paymentController");



const { protect } = require("../middleware/authMiddleware");






// Create PayPal payment order

router.post(

    "/create",

    protect,

    createPaypalOrder

);






// Capture PayPal payment

router.post(

    "/capture",

    protect,

    capturePaypalOrder

);







module.exports = router;