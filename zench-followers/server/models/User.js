const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

    fullname: {
        type: String,
        required: true,
        trim: true
    },

    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    phone: {
        type: String,
        required: true
    },

    country: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    balance: {
        type: Number,
        default: 0
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    status: {
        type: String,
        enum: ["active", "suspended", "banned"],
        default: "active"
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    avatar: {
        type: String,
        default: ""
    },

    lastLogin: {
        type: Date
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("User", UserSchema);