//----task 1-------
const MovieName = "The Dark knight";

console.log(MovieName.includes("Dark"))
console.log(MovieName.includes("Avengers"))
console.log(MovieName.indexOf("knight"))
console.log(MovieName.slice(0,8))


//------task 2-------
const movieename = "Dangal"
const ticketprice = 200
const quantity = 3
const totalAmount = ticketprice*quantity

console.log(`you booked ${quantity} tickets for ${movieename}.`);
console.log(`Total amount :$${totalAmount}`);
