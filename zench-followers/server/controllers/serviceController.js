// =====================================
// Zench Followers - Service Controller
// =====================================


const Service = require("../models/Service");





// GET ALL SERVICES

exports.getServices = async (req, res) => {

    try {


        const services = await Service.find({

            active:true

        });


        res.json(services);



    } catch(error){


        res.status(500).json({

            message:error.message

        });


    }

};







// GET SINGLE SERVICE

exports.getService = async(req,res)=>{


    try{


        const service = await Service.findById(

            req.params.id

        );



        if(!service){


            return res.status(404).json({

                message:"Service not found"

            });


        }




        res.json(service);



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// CREATE SERVICE (ADMIN)

exports.createService = async(req,res)=>{


    try{


        const service = await Service.create({


            name:req.body.name,


            category:req.body.category,


            price:req.body.price,


            description:req.body.description,


            provider:req.body.provider,


            active:true



        });




        res.status(201).json({


            message:
            "Service created successfully",


            service


        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// UPDATE SERVICE (ADMIN)

exports.updateService = async(req,res)=>{


    try{


        const service = await Service.findByIdAndUpdate(


            req.params.id,


            req.body,


            {

                new:true

            }


        );




        if(!service){


            return res.status(404).json({

                message:
                "Service not found"

            });


        }




        res.json({


            message:
            "Service updated",


            service


        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};








// DELETE SERVICE (ADMIN)

exports.deleteService = async(req,res)=>{


    try{


        const service = await Service.findByIdAndDelete(

            req.params.id

        );



        if(!service){


            return res.status(404).json({

                message:
                "Service not found"

            });


        }





        res.json({


            message:
            "Service deleted successfully"


        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};