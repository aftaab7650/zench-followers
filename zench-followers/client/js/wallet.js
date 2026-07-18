// =====================================
// Zench Followers - Wallet JS
// =====================================


const walletBalance =
document.getElementById("walletBalance");


const transactionList =
document.getElementById("transactionList");


const paypalButton =
document.getElementById("paypalButton");



const amountInput =
document.getElementById("amount");





// Load Wallet Data

async function loadWallet(){


    try{


        const token =
        localStorage.getItem("token");



        const response = await fetch(

            "http://localhost:5000/api/wallet",

            {

                headers:{

                    "Authorization":
                    `Bearer ${token}`

                }

            }

        );




        const wallet =
        await response.json();




        walletBalance.innerHTML =

        "$" + Number(wallet.balance)
        .toFixed(2);





        displayTransactions(

            wallet.transactions

        );




    }

    catch(error){


        console.log(error);


    }


}








// Display Transactions


function displayTransactions(transactions){


    if(!transactions ||
       transactions.length === 0){


        transactionList.innerHTML =

        "<p>No transactions yet.</p>";

        return;

    }



    transactionList.innerHTML = "";



    transactions.reverse()
    .forEach(transaction=>{


        const div =
        document.createElement("div");


        div.className =
        "transaction-card";



        const typeClass =
        transaction.type === "Deposit"
        ? "deposit"
        : "payment";




        div.innerHTML = `


        <div>

            <strong>
            ${transaction.type}
            </strong>

            <br>

            <small>
            ${transaction.description}
            </small>

        </div>


        <div class="${typeClass}">

            ${
              transaction.type === "Deposit"
              ? "+"
              : "-"
            }

            $${transaction.amount}

        </div>


        `;



        transactionList.appendChild(div);



    });


}








// PayPal Button Action


paypalButton.addEventListener(

"click",

async()=>{


    const amount =
    amountInput.value;




    if(!amount || amount <= 0){


        alert(
        "Enter a valid amount"
        );

        return;

    }





    try{


        const token =
        localStorage.getItem("token");



        // Create PayPal order


        const response =
        await fetch(

        "http://localhost:5000/api/payments/create",

        {

        method:"POST",

        headers:{


            "Content-Type":
            "application/json",


            "Authorization":
            `Bearer ${token}`


        },


        body:JSON.stringify({

            amount

        })


        });



        const data =
        await response.json();



        if(data.id){


            alert(
            "PayPal order created. Next we connect PayPal checkout."
            );


            console.log(
            "PayPal Order ID:",
            data.id
            );


        }



    }


    catch(error){


        console.log(error);

        alert(
        "Payment error"
        );


    }


});







loadWallet();