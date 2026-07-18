// =====================================
// Zench Followers - Main Server
// =====================================

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");


// Routes

const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const walletRoutes = require("./routes/walletRoutes");
const adminRoutes = require("./routes/adminRoutes");




// App

const app = express();




// Middleware

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({

    extended:true

}));




// Static Frontend

app.use(

    express.static(

        path.join(__dirname,"../client")

    )

);




// Database Connection

mongoose.connect(process.env.MONGO_URI)

.then(()=>{

    console.log("MongoDB Connected Successfully");

})

.catch((error)=>{

    console.log("MongoDB Error:",error.message);

});






// ===============================
// API Routes
// ===============================


app.use(

    "/api/auth",

    authRoutes

);



app.use(

    "/api/orders",

    orderRoutes

);



app.use(

    "/api/services",

    serviceRoutes

);



app.use(

    "/api/payments",

    paymentRoutes

);



app.use(

    "/api/wallet",

    walletRoutes

);



app.use(

    "/api/admin",

    adminRoutes

);







// Home Route

app.get("/",(req,res)=>{

    res.send("Zench Followers API Running");

});







// 404 Handler

app.use((req,res)=>{

    res.status(404).json({

        success:false,

        message:"API Route Not Found"

    });

});







// Start Server

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(

        `🚀 Zench Followers Server Running on Port ${PORT}`

    );

});