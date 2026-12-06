/*function verifyPayment(transactionId){
    if(transactionId===undefined){
        console.log("payment failed")
        return;
    }

    console.log("transactionId",transactionId) 

    console.log("Payment successfull")

}
 verifyPayment("")
 //rest operator is generally used to collect the things

 function addExpense(...exp){
    console.log("expenses",exp)

    //return exp1+exp2;
 }

 const total = addExpense(20,23)
 console.log("total",total)

 //this keyword does not work in arrow function


 const verifyPayment = (transactionId) => {
    if (transactionId === undefined) {
        console.log("payment failed");
        return;
    }

    console.log("transactionId", transactionId);
    console.log("Payment successful");
};*/
 
//callback functions

function calc(num1,num2,callback){
    return callback
}
    function add(num1,num2){
        return num1+num2;
        
    }


console.log(calc(2,4,add))

//map func iterate in array and return 
const oddNumber=Number.filter((nums)=>nums%2!=0)


/*
const shoppingCart = {
    customerName: "Rahul",
    items: [
        { name: "Milk", price: 30, quantity: 2 },
        { name: "Bread", price: 40, quantity: 1 },
        { name: "Eggs", price: 90, quantity: 2 },
        { name: "Rice", price: 250, quantity: 1 }
    ]
};

// Calculate total of given prices using rest parameter
function calculateCartTotal(...prices) {
    let total = 0;

    for (let price of prices) {
        total = total + price;
    }

    return total;
}

// Calculate total cost of one item
function calculateItemTotal(item) {
    return item.price * item.quantity;
}

// Calculate complete bill
function calculateCartBill(cart) {
    let total = 0;

    for (let item of cart.items) {
        total = total + calculateItemTotal(item);
    }

    // Apply 10% discount if bill exceeds 2000
    if (total > 2000) {
        total = total - (total * 0.10);
    }

    return total;
}

// Display checkout summary
function displayCheckoutSummary(cart) {
    console.log("Customer Name:", cart.customerName);
    console.log("Items:");

    for (let item of cart.items) {
        console.log(
            item.name,
            "Price:", item.price,
            "Quantity:", item.quantity,
            "Total:", calculateItemTotal(item)
        );
    }

    let bill = calculateCartBill(cart);

    console.log("Final Bill:", bill);
}

displayCheckoutSummary(shoppingCart);*/
