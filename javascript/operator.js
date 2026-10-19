// arthmetc operator


console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);

//comparison operator
console.log(2=2);
console.log(2>1);
console.log(1<2);
console.log(1!=2);

//logical
if(2>1 && 3>2){
    console.log("hello")
}
console.log(2+"203") //2203
console.log(2+204)//206
console.log(403-"203")//200
console.log(2*"5")//10



//assignment operator = '<= , >= , == ,=== , != '

let a=20
let b=30
console.log(a===b)
console.log(a==b)
console.log(a>b)
console.log(a<b)
console.log(a!=b)

// ternery operator = ? !

let z = 10
let y = 5
let c = (z>y) ? "z is greater" : "y is greater"
console.log(c)

// null coalsing operator = ??

let x = 34
console.log(x ?? "right side value")

let h = undefined
console.log(h ?? "right side value")

// spread operator --imp = array copy

let arr=[3,5,6,7] //way to create array in js 
console.log(...arr)

let arr2 = arr //wrong way to copy or modify
arr2[0] =100 
console.log('arr2 =>',arr2)
console.log('arr1 =>',arr) 


let arr2 = [...arr] //correct
arr2[0] =100 
console.log('arr2 =>',arr2)
console.log('arr1 =>',arr)

// rest operator multiple single elements ko combine krke single array me

function adding(...nums){
    let sum =0
    for(let i=0;i<nums.length;i++){
        sum += nums[i]
    }
    return sum
}
 console.log(adding(3,4,7,2,1))

 // object create 
let obj ={
    name:'Ankita',
    age: 21,
    address:{
        city: 'delhi',
        pin: 12345,
    }

}
console.log(obj['name'])

let obj2={...obj} //shallow copy --ek level p ...nested nhi krega

obj2.address.city= "mumbai"
console.log(obj.address.city)

 //deep copy --whole
let obj2 = structuredClone(obj) 

// math functions---
// math is a object

let pi = Math.PI
console.log(pi)

console.log(Math.round(4.5))
console.log(Math.round(4.8))
console.log(Math.round(4.3))

console.log(Math.floor(4.5))
console.log(Math.ceil(4.5))

console.log(Math.min(4,5,6,7,4))
console.log(Math.max(4,5,6,7,8))

console.log(Math.sqrt(4.5))
console.log(Math.cbrt(4.5))

console.log(Math.random()*10) //output givess decimal value

console.log(Math.floor(Math.random()*10)+1) // random value from 0 to 10 +1 for start from 1

