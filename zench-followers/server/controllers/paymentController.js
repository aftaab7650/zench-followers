// =====================================
// Zench Followers - Payment Controller
// =====================================


const {
    createPayment,
    capturePayment

} = require("../services/paypalService");


const Wallet = require("../models/Wallet");






// CREATE PAYPAL ORDER

exports.createPaypalOrder = async(req,res)=>{


    try{


        const {

            amount

        } = req.body;



        const order = await createPayment(amount);




        res.json({


            id:
            order.id


        });



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// CAPTURE PAYPAL PAYMENT

exports.capturePaypalOrder = async(req,res)=>{


    try{


        const {

            orderId,
            amount

        } = req.body;




        const result = await capturePayment(

            orderId

        );





        // Find or create wallet

        let wallet = await Wallet.findOne({

            user:req.user.id

        });





        if(!wallet){


            wallet = await Wallet.create({

                user:req.user.id,

                balance:0

            });


        }






        // Add money after successful payment

        wallet.balance += Number(amount);




        wallet.transactions.push({


            type:"Deposit",

            amount:Number(amount),

            method:"PayPal",

            description:
            "PayPal wallet deposit",

            status:"Completed"


        });





        await wallet.save();






        res.json({


            message:
            "Payment completed successfully",


            paypal:
            result,


            balance:
            wallet.balance



        });



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};