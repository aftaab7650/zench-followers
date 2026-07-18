// =====================================
// Zench Followers - Order Model
// =====================================

const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema({


    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User",

        required:true

    },



    service:{


        type:String,

        required:true


    },



    link:{


        type:String,

        required:true


    },



    quantity:{


        type:Number,

        required:true


    },



    paymentMethod:{


        type:String,

        required:true


    },



    total:{


        type:Number,

        required:true


    },



    status:{


        type:String,

        enum:[

            "Pending",

            "Processing",

            "Completed",

            "Cancelled"

        ],


        default:"Pending"


    },



    createdAt:{


        type:Date,

        default:Date.now


    }



});




module.exports =
mongoose.model(
    "Order",
    orderSchema
);