//Synchronous (one after another) ----Each statement waits for the previous one to finish.

// Asynchronus --continue executing other code without waiting for that task to finish.

console.log("I am task1")

console.log("I am task2")

//setTimeout -- Kisi code ko kuch time baad execute karwana ho

setTimeout(() => console.log("Ankita"), 2000) //2000 milisecond 

console.log("I am task3")

Promise.resolve().then(()=>console.log("promise resolved"))

//global execution context --important
//  ---1.memory phase--declared variable
//  2. execution phase ---2.1 Memory phase--variables inside a function  2.2 execution phase - executes values

function placeholder(callback){
    

}