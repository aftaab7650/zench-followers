// =====================================
// Zench Followers - PayPal Service
// =====================================


const paypal = require("@paypal/checkout-server-sdk");





// PayPal Environment


function environment(){


    if(process.env.PAYPAL_MODE === "live"){


        return new paypal.core.LiveEnvironment(

            process.env.PAYPAL_CLIENT_ID,

            process.env.PAYPAL_CLIENT_SECRET

        );


    }


    else{


        return new paypal.core.SandboxEnvironment(

            process.env.PAYPAL_CLIENT_ID,

            process.env.PAYPAL_CLIENT_SECRET

        );


    }


}







// PayPal Client


function client(){


    return new paypal.core.PayPalHttpClient(

        environment()

    );


}







// Create Payment Order


async function createPayment(amount){


    const request =

    new paypal.orders.OrdersCreateRequest();



    request.requestBody({


        intent:"CAPTURE",


        purchase_units:[

            {

                amount:{

                    currency_code:"USD",

                    value:

                    amount.toString()

                }

            }

        ]


    });





    const response = await client().execute(request);



    return response.result;



}








// Capture Payment


async function capturePayment(orderId){


    const request =

    new paypal.orders.OrdersCaptureRequest(

        orderId

    );



    request.requestBody({});



    const response = await client().execute(request);



    return response.result;



}







module.exports = {


    createPayment,

    capturePayment


};