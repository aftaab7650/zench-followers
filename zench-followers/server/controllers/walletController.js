// =====================================
// Zench Followers - Wallet Controller
// =====================================

const Wallet = require("../models/Wallet");




// GET USER WALLET

exports.getWallet = async (req, res) => {

    try {

        let wallet = await Wallet.findOne({
            user: req.user.id
        });


        // Create wallet if user does not have one

        if (!wallet) {

            wallet = await Wallet.create({

                user: req.user.id,

                balance: 0

            });

        }


        res.json(wallet);


    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};







// ADD MONEY TO WALLET
// Called after PayPal payment verification

exports.addMoney = async (req, res) => {

    try {


        const {
            amount,
            method,
            description
        } = req.body;



        let wallet = await Wallet.findOne({

            user: req.user.id

        });



        if (!wallet) {


            wallet = await Wallet.create({

                user:req.user.id,

                balance:0

            });


        }



        wallet.balance += Number(amount);



        wallet.transactions.push({


            type:"Deposit",

            amount:Number(amount),

            method:method || "PayPal",

            description:
            description || "Wallet deposit",

            status:"Completed"


        });



        await wallet.save();



        res.json({

            message:
            "Money added successfully",

            balance:
            wallet.balance

        });



    } catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};







// PAY USING WALLET

exports.payWithWallet = async(req,res)=>{


    try{


        const {

            amount,
            description

        } = req.body;



        const wallet = await Wallet.findOne({

            user:req.user.id

        });




        if(!wallet){


            return res.status(404).json({

                message:
                "Wallet not found"

            });


        }





        if(wallet.balance < amount){


            return res.status(400).json({

                message:
                "Insufficient wallet balance"

            });


        }





        wallet.balance -= Number(amount);



        wallet.transactions.push({


            type:"Payment",

            amount:Number(amount),

            method:"Wallet",

            description:
            description || "Service purchase",

            status:"Completed"


        });



        await wallet.save();




        res.json({


            message:
            "Payment successful",


            balance:
            wallet.balance


        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// TRANSACTION HISTORY

exports.getHistory = async(req,res)=>{


    try{


        const wallet = await Wallet.findOne({

            user:req.user.id

        });



        if(!wallet){

            return res.json([]);

        }



        res.json(

            wallet.transactions

        );



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};