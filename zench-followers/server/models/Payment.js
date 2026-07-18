const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({

    user:{

        type:mongoose.Schema.Types.ObjectId,
        ref:"User"

    },

    transactionId:String,

    amount:Number,

    currency:{

        type:String,
        default:"USD"

    },

    method:{

        type:String,
        default:"PayPal"

    },

    status:String,

    createdAt:{

        type:Date,
        default:Date.now

    }

});

module.exports = mongoose.model("Payment",PaymentSchema);