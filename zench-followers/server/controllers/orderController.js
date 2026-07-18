// =====================================
// Zench Followers - Order Controller
// =====================================


const Order = require("../models/Order");





// CREATE ORDER

exports.createOrder = async (req,res)=>{


    try{


        const {

            service,
            link,
            quantity,
            paymentMethod,
            total


        } = req.body;




        const order = await Order.create({


            user:req.user.id,

            service,

            link,

            quantity,

            paymentMethod,

            total



        });





        res.status(201).json({


            message:
            "Order created successfully",


            order


        });



    }


    catch(error){


        res.status(500).json({


            message:error.message


        });


    }


};







// GET USER ORDERS


exports.getMyOrders = async(req,res)=>{


    try{


        const orders =
        await Order.find({

            user:req.user.id

        })

        .sort({

            createdAt:-1

        });





        res.json(orders);



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// ADMIN GET ALL ORDERS


exports.getAllOrders = async(req,res)=>{


    try{


        const orders =

        await Order.find()

        .populate(
            "user",
            "name email"
        )

        .sort({

            createdAt:-1

        });





        res.json(orders);



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// ADMIN UPDATE STATUS


exports.updateOrderStatus = async(req,res)=>{


    try{


        const order =

        await Order.findById(
            req.params.id
        );



        if(!order){


            return res.status(404).json({

                message:
                "Order not found"

            });


        }





        order.status =
        req.body.status;



        await order.save();




        res.json({


            message:
            "Order status updated",


            order


        });



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};