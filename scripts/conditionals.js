console.log("Conditionals");

// if-statement condition (y/n)
// --- syntax ----
// if(condition){
// code to be run if the condition is true
//}


let result = 80;

if(result > 60){
    console.log("You passed the exam");
}

// case 1:  5 == 5 -> true
// case 2:  5 == "5" -> true
// case 3:  5 === "5" -> false

// if-else statement codition (y/n)
// --- SYNTAX ---
// if(condition){
// code to be run if the condition is true
//}else{
// code to be run if the condition is false
//

let points = 77;

if(points > 60){
    console.log("You won!");
} else {
    console.log("You lose!");
}

let boilingTemp = 101;

if(boilingTemp > 100){
    console.log("The water should be boiling");
} else {
    console.log("The water should not be boiling")
}

// else-if condition
// if(condition1){
// code to be run if the condition1 is true
//}else if(condition 2){
// code to be run if the condition2 is true
//}else{
// code to be run if conditions are false
//

let age = 62;

if(age < 13){
    console.log("You are a child");
} else if (age < 21){
    console.log("You are a teenager");
} else if (age < 64){
    console.log("You are an adult");
} else {
    console.log("You are a senior");
}


// challenge 2: 
// Scenario:
// You're designing a tiny system for self-driving bikes.
// Instructions:
// Ask for the traffic light color 
// ("green", "yellow", or "red") and tell the 
// bike what to do (Go!, Slow down, stop) 

let trafficLight = "green";

if (trafficLight === "green") {
    console.log("Go!");
} else if (trafficLight === "yellow") {
    console.log("Slow down");
} else if (trafficLight === "red") {
    console.log("Stop");
} else {
    console.log("Invalid traffic light color");
}


// && and || operators
// && = AND -  both conditions must be true
// || = OR - at least one condition must be true

let hour = 16;

if(hour >= 12 && hour <=16){
    console.log("It's lunch time!");
}

let isWeekend = false;
let isHoliday = true;

if(isWeekend || isHoliday){
    console.log("Restaurant is closed today");
} else  {
    console.log("Restaurant is open");
}

// if inside a function
// you will need this for the assignment

function checkAge(age){
    if(age >= 18){
        return "Can order alcohol";
 } else {
    return "Cannot order alcohol";
    }  
}

let order1 = checkAge(20);
console.log(order1);

let order2 = checkAge(15);
console.log(order2);