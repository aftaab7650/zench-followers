// =====================================
// Zench Followers - Wallet Routes
// =====================================


const express = require("express");

const router = express.Router();



const {

    getWallet,
    addMoney,
    payWithWallet,
    getHistory

} = require("../controllers/walletController");



const { protect } = require("../middleware/authMiddleware");





// Get wallet balance

router.get(

    "/",

    protect,

    getWallet

);





// Add money after PayPal verification

router.post(

    "/deposit",

    protect,

    addMoney

);





// Pay for services using wallet

router.post(

    "/pay",

    protect,

    payWithWallet

);





// View transactions

router.get(

    "/history",

    protect,

    getHistory

);






module.exports = router;