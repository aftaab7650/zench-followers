const bcrypt = require("bcrypt");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// ==========================
// Register User
// ==========================

const registerUser = async (req, res) => {

    try {

        const {
            fullname,
            username,
            email,
            phone,
            country,
            password
        } = req.body;

        // Check if email already exists
        const emailExists = await User.findOne({ email });

        if (emailExists) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        // Check if username already exists
        const usernameExists = await User.findOne({ username });

        if (usernameExists) {
            return res.status(400).json({
                success: false,
                message: "Username already exists"
            });
        }

        // Encrypt password
        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({

            fullname,
            username,
            email,
            phone,
            country,
            password: hashedPassword

        });

        res.status(201).json({

            success: true,

            token: generateToken(user._id),

            user: {

                id: user._id,
                fullname: user.fullname,
                username: user.username,
                email: user.email,
                balance: user.balance

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================
// Login User
// ==========================

const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid email or password"

            });

        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {

            return res.status(401).json({

                success: false,

                message: "Invalid email or password"

            });

        }

        res.json({

            success: true,

            token: generateToken(user._id),

            user: {

                id: user._id,
                fullname: user.fullname,
                username: user.username,
                email: user.email,
                balance: user.balance

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    registerUser,
    loginUser

};