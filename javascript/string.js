//string create

let string1 = "ankita" //1st method.... Here "ankita" is a primitive string.

let string2 = new String('ankita') //2nd method...Here JavaScript creates a String object.

console.log(string1)
console.log(typeof string1)
console.log(typeof string2)

console.log(string1.length); // length of the string
console.log(string1.indexOf('k'));//find the index

console.log(string1.toUpperCase()); //convert in upercase


console.log(string1.trim()) //remove extra space

console.log(string1.includes("ah")) //check substring

let url = "https://www.google.com/search?q=mdn+web+docs"
console.log(url.replace("+","_"))

let name = "Ankita";
console.log(name.slice(0, 3)); //extract a part of a string.
//Negative indexing starts from the end


let movie = "The Dark Knight";
console.log(movie.replace("Dark", "Black"));//replace text

let x = "Ankita Singh";
console.log(x.split(" ")); //convert string into array

let y = "Ankita";
let age = 21;
console.log(`My name is ${y} and I am ${age} years old.`);



