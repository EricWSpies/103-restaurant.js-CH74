// Variables

let num1 = 2;
num1 = 3;

const num2 = 2;

function greet(name) { 
    return "Hello " + name + "!";
}

console.log(greet("Eric"));

function sum() {
    console.log(10+10);
}
sum();

let sum2 = function(){
    console.log(3+3);
}

sum2();


function multipleThree(num1) {
    return num1 * 3;
}

console.log(multipleThree(4)); // 12

function sum(num1, num2) {
    console.log(num1 + num2);
}

sum(4,6); // 10
sum(4,10); // 14

function sum3(num1, num2) {
    return num1 + num2;
}

const result1 = sum3(5,6); // 11

console.log(result1);

// return function needs to be on bottom

let total = 0;

function addCart(price) { 
    return total +=price;       //  += total = total + price
}

addCart(200);
addCart(400);

console.log(total);

function calculateTaxes(total) {
    return 1.11 * total;
}

console.log(total);

const totalToPay = calculateTaxes(total);
console.log('The Total is: ${totalToPay}');

function doubleNumber(num5) {
    return num5 * 2;
}

console.log(doubleNumber(4));

function combineNames(firstName = "Unknown", lastName = "Unknown") {
    return firstName + " " + lastName;
}

console.log(combineNames("Alice", "Johnson")); // Alice Johnson
console.log(combineNames("Alice"));            // Alice Unknown
console.log(combineNames());                   // Unknown Unknown