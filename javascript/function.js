function verifyPayment(transactionId){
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
};

