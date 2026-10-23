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

//----task3-----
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