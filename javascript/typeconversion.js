// type conversion -- 2 types 
// implicit -- js does automatic conversion


// explicit -- manually ..

let s = 'hello'
console.log(s)
console.log(typeof s)
let n = Number(s)
console.log(n) // not a number--nan
console.log(typeof n)

let x = null
let k = String(x)
console.log(k)
console.log(typeof k)

let y = 0
let l = Boolean(y) // 0 and below --false 
console.log(l)


//Implicit

let a =  100
let b ='20'
console.log(a+b) //10020
console.log(a-b) //80
console.log(a*b) //2000
console.log(a/b) //5 

// loops

 //for loop
 for(let i=0;i<10;i++){
    console.log(i)
 }

 //while loop
 let v =1
 while(v<6){
    console.log(v)
    v++
 }
 //do while

 //prime no 
 let p = 17;
let isPrime = true;

if (p<= 1) {
    isPrime = false;
} else {
    for (let m = 2; m <= Math.sqrt(p); m++) {
        if (p % m === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(p + " is a prime number");
} else {
    console.log(p + " is not a prime number");
}


