//hoisting-  hoisting means declarations are processed before the code in their scope executes.

console.log(a); // ReferenceError
let a = "ankita";

console.log(b); // ReferenceError
const b = 20;

//For var, the declaration is hoisted, but the assignment is not.

console.log(x); // undefined
var x = 10;

fn();
 function fn(){
    console.log('hello world')
 }

 username="ankita"

 console.log(username)
