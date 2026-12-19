function checkDelivery(orderTotal){
    if(orderTotal >= 30){
        return "Order total: $  " +   + - + "Free Delivery!"
    } else {
        return "Order total: " +   + - + "Delivery fee applies."
    }
}


checkDelivery(35);
checkDelivery(22);
checkDelivery(30);