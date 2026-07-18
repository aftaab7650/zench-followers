const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema({

    serviceId:Number,

    name:String,

    category:String,

    rate:Number,

    min:Number,

    max:Number,

    type:String,

    refill:Boolean,

    cancel:Boolean

});

module.exports = mongoose.model("Service",ServiceSchema);