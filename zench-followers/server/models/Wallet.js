// =====================================
// Zench Followers - Wallet Model
// =====================================

const mongoose = require("mongoose");



const walletSchema = new mongoose.Schema({


    // Owner of the wallet

    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true,

        unique: true

    },



    // Available balance

    balance: {

        type: Number,

        default: 0

    },



    // Currency used

    currency: {

        type: String,

        default: "USD"

    },



    // Transaction history

    transactions: [

        {

            type: {

                type: String,

                enum: [

                    "Deposit",

                    "Payment",

                    "Refund"

                ],

                required: true

            },


            amount: {

                type: Number,

                required: true

            },


            method: {

                type: String,

                default: "PayPal"

            },


            description: {

                type: String,

                default: ""

            },


            status: {

                type: String,

                enum: [

                    "Pending",

                    "Completed",

                    "Failed"

                ],

                default: "Completed"

            },


            createdAt: {

                type: Date,

                default: Date.now

            }


        }

    ],




    createdAt: {

        type: Date,

        default: Date.now

    },


    updatedAt: {

        type: Date,

        default: Date.now

    }


});




// Update date automatically

walletSchema.pre("save", function(next){

    this.updatedAt = Date.now();

    next();

});





module.exports = mongoose.model(
    "Wallet",
    walletSchema
);