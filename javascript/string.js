//string create

let string1 = "ankita" //1st method
let string2 = new String('ankita') //2nd method

console.log(string1)
console.log(typeof string1)
console.log(typeof string2)

console.log(string1.trim()) //remove extra space
console.log(string1.includes("ah")) //check substring

let url = "https://www.google.com/search?q=mdn+web+docs"
console.log(url.replace("+","_"))
