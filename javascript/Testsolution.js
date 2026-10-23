/*Q1. What will be the output?
● A. null, number, array
● B. object, number, object
● C. object, NaN, array
● D. undefined, number, object*/

console.log(typeof null);
console.log(typeof NaN);
console.log(typeof []);

//q1 - b(object,number,object)

console.log(2 + "203");
console.log(403 - "203");
console.log(2 * "12abc");
//q2 - 

/*Q3. Which statement about let, const, and var is correct?
● A. var is block-scoped.
● B. let can be redeclared in the same scope without error.
● C. A const object cannot have its properties modified.
● D. let and const are block-scoped, while var is function-scoped.*/

//q3 - d

let score = 12;
if (score > 10) {
var result = "Pass";
let status = "Eligible";
}
console.log(result);
console.log(status);
//q4 - B    ...let block scope


//q5 - b(for ..of)
//q6 - c 
//q7 -b 
//q8 - c

console.log("5" + 2); //52 ..it concatinates 
console.log("5" - 2); //3 ...- converts the string into number
console.log(true + 2); //3 ...true gives 1
console.log(Boolean("false")); //false

var amount = 100;
function calculate() {
var amount = 200;
let discount = 20;
if (true) {
var amount = 300;
let discount = 50;
console.log(amount, discount);
}
console.log(amount, discount);
}
calculate();
console.log(amount);

//300 50 
//300 20
//100

function calculatePrice(price, quantity) {
console.log(price * quantity);
}
const result = calculatePrice(100, 3);
console.log(result);
// 300 ..undefined 
//need a return statement for result

const products = ["Milk", "Bread", "Rice"];
products[1] = "Eggs";
products.push("Oil");
console.log(products); //milk,egg,rice,oil
console.log(products.length); //4

const employee = {
name: "Aman",
salary: 30000,
showDetails() {
console.log(this.name, this.salary);
}
};
employee.showDetails();
// Aman 30000

function addNumbers(...numbers) {
return numbers.length;
}
const values = [10, 20, 30, 40];
console.log(addNumbers(values));
console.log(addNumbers(...values));
//1 ..4 In the/ first call, the complete array is passed as one argument, so the length is 1. 
//In the second call, ...values separates the array into four values, so the length is 4. 

/*if (true) {
let message = "Order placed successfully";
}

console.log(message);*/

if (true) {
let message = "Order placed successfully";
console.log(message);
}




//16. 
function calculateCartTotal(...prices) {
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += prices[i];
    }

    return total;
}

console.log(calculateCartTotal(100, 200, 300));

/*Explanation
The original  uses i <= prices.length, which makes the loop run one extra time. 
At that point, prices[i] is undefined, so the total becomes NaN. 
I changed <= to < so the loop stops at the last valid index.
*/

//17.
const user = {
    userName: "Rahul",

    showName() {
        console.log(this.userName);
    }
};

user.showName();
/*explanation
The arrow function does not have its own this, so it may not access userName from the object. 
I used a regular method instead, where this refers to the user object.
Arrow functions are useful for short callbacks, like inside map() or filter().
*/
//18.

console.log([] + []);
console.log([] + {});
console.log("5" - - "2");
console.log(null + 1);
/*answer
""
[object Object]
7
1*/
/*explanation
1. [ ] + [] gives an empty string because both empty arrays convert to empty strings.
2. [ ] + {} gives "[object Object]" because the empty array becomes "" and the object becomes "[object Object]".
3. "5" - -"2" gives 7 because "5" becomes 5, and -"2" becomes -2. So, 5 - (-2) = 7.
4. null + 1 gives 1 because null converts to 0. So, 0 + 1 = 1.
*/

//19.
/*
console.log(a);
var a = 10;
console.log(b);
let b = 20;

answer
1.console.log(a); executes successfully and prints undefined
2.console.log(b); produces a ReferenceError because b is accessed before its let declaration.
3.Hoisting: JavaScript processes variable declarations before executing the code. 
A var variable is initialized with undefined.
 A let or const variable cannot be accessed before its declaration is initialized. 
Accessing it causes a ReferenceError.
*/

 /*1. **Difference between == and ===:**  
`==` compares values after type conversion, while `===` compares both value and data type.  
Example: `5 == "5"` is true, but `5 === "5"` is false.

2. **Difference between undefined and null:**  
`undefined` means a variable has been declared but no value has been assigned. `null` means an empty value has been intentionally assigned to a variable.

3. **Difference between for...in and for...of:**  
`for...in` is used to iterate over the keys or indexes of an object or array. `for...of` is used to iterate over the actual values of an iterable.

4. **Can a function return another function?**  
Yes, a function can return another function. This is useful in higher-order functions and closures. For example, a function can return a function based on a user's role or permission.

5. **What happens if a function has no explicit return statement?**  
If a function does not have an explicit `return` statement, it automatically returns `undefined`.

6. **Difference between passing a primitive value and an object to a function:**  
Primitive values are passed by value, so changing the parameter does not affect the original value. Objects are also passed by value, but the value is a reference to the object, so modifying the object's properties can affect the original object.

7. **Difference between shallow copying and deep copying:**  
A shallow copy copies only the first level of an object, while nested objects still share the same reference. A deep copy creates a completely independent copy, including nested objects.

8. **Why is NaN !== NaN true?**  
`NaN` means "Not a Number". According to JavaScript rules, `NaN` is not equal to itself. Therefore, `NaN !== NaN` returns true.

9. **Difference between function declarations and function expressions regarding hoisting:**  
Function declarations are fully hoisted, so they can be called before they are declared. Function expressions are not usable before their initialization.

10. **When would you use an arrow function instead of a regular function?**  
Arrow functions are useful for short functions and callbacks such as `map()`, `filter()`, and `forEach()`. They are also useful when we want to use the `this` value from the surrounding scope.
*/


