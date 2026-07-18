// =====================================
// Zench Followers - Checkout JS
// =====================================


const service = document.getElementById("service");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");

const checkoutForm = document.getElementById("checkoutForm");



// Calculate Price

function calculatePrice(){

    const selectedService = service.options[service.selectedIndex];

    if(!selectedService.dataset.price){

        totalPrice.innerHTML = "$0";
        return;

    }


    const pricePer1000 = Number(selectedService.dataset.price);

    const amount = Number(quantity.value);


    const total = (pricePer1000 / 1000) * amount;


    totalPrice.innerHTML = "$" + total.toFixed(2);

}



// Run when service changes

service.addEventListener(
    "change",
    calculatePrice
);



// Run when quantity changes

quantity.addEventListener(
    "input",
    calculatePrice
);




// Submit Order

checkoutForm.addEventListener(
"submit",
async function(e){


    e.preventDefault();



    const orderData = {


        service: service.value,

        link:
        document.getElementById("link").value,


        quantity:
        quantity.value,


        paymentMethod:
        document.getElementById("paymentMethod").value,


        total:
        totalPrice.innerText.replace("$","")


    };




    try{


        const response = await fetch(
            "http://localhost:5000/api/orders",
            {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },


            body:
            JSON.stringify(orderData)


            });



        const data = await response.json();



        if(response.ok){


            alert(
            "Order placed successfully!"
            );


            window.location.href =
            "orders.html";


        }


        else{


            alert(
            data.message || 
            "Order failed"
            );


        }




    }


    catch(error){


        console.log(error);


        alert(
        "Server connection error"
        );


    }



});




// Initial price

calculatePrice();