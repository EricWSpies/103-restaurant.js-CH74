// Part 1 — A function with no parameters

function showRestaurantName(name) {
    console.log(name);
}

showRestaurantName("wolfs Kitchen");


// Part 2 — A function with one parameter


function greetCustomer(name) {
    console.log("Welcome, " + name + "! We are happy to have you at Wolfs.");
}

greetCustomer("Maria");
greetCustomer("James");
greetCustomer("Sofia");

// Part 3 — A function with two parameters that returns a value

function calculateTotal(price, taxRate) {
  return price * (1 + taxRate);
}

const taxRate = 0.08;
const Steak = calculateTotal(40.00, taxRate);
const Pasta = calculateTotal(34.50, taxRate);
const Burger = calculateTotal(30.00, taxRate);

console.log("Steak - Total with tax: $ " + Steak.toFixed(2));

console.log("Pasta - Total with tax: $ " + Pasta.toFixed(2));

console.log("Burger - Total with tax: $ " + Burger.toFixed(2));


// Part 4 — A function that uses the result of another function

function calculateTip(totalPrice, tipPercent) {
  return totalPrice * (tipPercent / 100);
}

const dishName = "Steak";
const dishPrice = 40.00;
const tipPercent = 15;

const dishTotal = calculateTotal(dishPrice, taxRate);
const tipAmount = calculateTip(dishTotal, tipPercent);

console.log("Dish: " + dishName);
console.log("Price: $" + dishPrice.toFixed(2));
console.log("Total with tax: $" + dishTotal.toFixed(2));
console.log("Tip (" + tipPercent + "%): $" + tipAmount.toFixed(2));