// =====================================
// Zench Followers - Orders JS
// =====================================


const ordersList = document.getElementById("ordersList");



// Load Orders

async function loadOrders(){


    try{


        const token = localStorage.getItem("token");



        const response = await fetch(

            "http://localhost:5000/api/orders/my-orders",

            {

                method:"GET",

                headers:{

                    "Authorization":
                    `Bearer ${token}`

                }

            }

        );



        const orders = await response.json();



        if(!response.ok){

            throw new Error(
                orders.message || "Failed"
            );

        }




        displayOrders(orders);



    }


    catch(error){


        console.log(error);


        ordersList.innerHTML = `

        <div class="empty-orders">

            <h3>
            Unable to load orders
            </h3>

            <p>
            Please login again.
            </p>

        </div>

        `;


    }



}






// Display Orders


function displayOrders(orders){



    if(!orders || orders.length === 0){


        ordersList.innerHTML = `

        <div class="empty-orders">

            <h3>
            No orders found
            </h3>

            <p>
            Start your first order today.
            </p>

        </div>

        `;


        return;

    }






    ordersList.innerHTML = "";




    orders.forEach(order => {



        const card = document.createElement("div");


        card.className =
        "order-card";



        card.innerHTML = `


        <div class="order-header">


            <h3>
            ${order.service}
            </h3>


            <span class="status ${order.status.toLowerCase()}">

                ${order.status}

            </span>


        </div>




        <div class="order-info">


            <div class="info-box">

                <span>
                Link
                </span>

                <strong>
                ${order.link}
                </strong>

            </div>




            <div class="info-box">

                <span>
                Quantity
                </span>

                <strong>
                ${order.quantity}
                </strong>

            </div>





            <div class="info-box">

                <span>
                Payment
                </span>

                <strong>
                ${order.paymentMethod}
                </strong>

            </div>





            <div class="info-box">

                <span>
                Amount
                </span>

                <strong>
                $${order.total}
                </strong>

            </div>


        </div>


        `;



        ordersList.appendChild(card);



    });



}




// Start

loadOrders();