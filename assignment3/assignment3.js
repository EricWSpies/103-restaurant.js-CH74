// Part 1 — if only

function checkDelivery(orderTotal){
    if (orderTotal >= 30) {
        console.log("Order total: $" + orderTotal + " - Free delivery!");
    } else {
        console.log("Order total: $" + orderTotal + " - Delivery fee applies.");
    }
}

checkDelivery(35);
checkDelivery(22);
checkDelivery(30);

// Part 2 — if / else if / else

function getMenuType (menuType){
    
}

// Part 2 — if / else if / else

function getMenuType(hour) {
    if (hour >= 7 && hour <= 11) {
        console.log("Hour " + hour + " → Breakfast menu");
    } else if (hour >= 12 && hour <= 16) {
        console.log("Hour " + hour + " → Lunch menu");
    } else if (hour >= 17 && hour <= 22) {
        console.log("Hour " + hour + " → Dinner menu");
    } else {
        console.log("Hour " + hour + " → We are closed");
    }
}

getMenuType(8);
getMenuType(13);
getMenuType(19);
getMenuType(2);