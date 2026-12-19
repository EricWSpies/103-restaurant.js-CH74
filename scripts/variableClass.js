
// This is a comment //

/* This is a comment */

console.log("Hello World!")


// string variable

let myName = "Eric";
let myLastName = "Spies"

// numerical variable

let myHeight = 6.0;
let myAge = 35;

// boolean variable -- concatenate - operations 

let isAProfessor = false;
let isAStudent = true;


console.log(myName);
console.log(myLastName);
console.log(myHeight);
console.log(myAge);
console.log(isAProfessor);
console.log(isAStudent);

console.log("My name is " + myName + " I am " + myAge + " My height is " + myHeight + "ft");
console.log("My height is " + myHeight);
console.log("My age is " + myAge);


let num1 = 10;
let num2 = 2;

let addition = num1 + num2;
let substraction = num1 - num2;
let multiplication = num1 * num2;
let division = num1 / num2;

console.log("These are the fundamental arithmetic operations for " + num1 + " and " + num2);
console.log("Addition of " + num1 + " and " + num2 + " is equals to " + addition);
console.log("Substraction of " + num1 + " and " + num2 + " is equals to " + substraction);
console.log("Multiplication of " + num1 + " and " + num2 + " is equals to " + multiplication);
console.log("Division of " + num1 + " and " + num2 + " is equals to " + division);

console.log("Hello world!" + myAge);

let Radius = 3;
const numberPi = 3.14
let CircleArea = numberPi * (Radius * Radius);

console.log("The area of a circle with a radius of " + Radius + " is the " + CircleArea);

// area of circle is 3.14 x r^2


// Assignment 1 FSDI 103 CH74 

let currentHour = new Date().getHours();

let mySpecialMon = "Shrimp Cocktail"
let mySpecialTue = "Carne Asada Tacos"
let mySpecialWed = "Philly Cheese Steak"
let mySpecialThu = "Caesar Salad"
let mySpecialFri = "Demi Glaze" 
let mySpecialSat = "Stir Fry"
let mySpecialSun = "Clam Chowder"

let myTablesOpen = 12;
let myStatus = (currentHour >= 11 && currentHour < 22) ? "Open" : "Closed";

  
console.log("Today's special: " + mySpecialMon);
console.log("Status: " + myStatus);
console.log("Available tables:" + myTablesOpen);

console.log("Updated Report" + "\n" + "Today's special: " + mySpecialThu + "\n" + "Status: " + myStatus + "\n" + "Available tables:" + myTablesOpen);


// variable is like a container with items inside