// Dishes Data
const dishData = [
    { name: "Italian pasta", price: 9.55 },
    { name: "Rice with veggies", price: 8.65 },
    { name: "Chicken with potatoes", price: 15.55 },
    { name: "Vegetarian Pizza", price: 6.45 },
];
// Tax Value 
const tax = 1.20;

//Task 1: Implement getPrices()
function getPrices(taxBoolean) {
    // WRITE YOUR CODE HERE
    if (typeof taxBoolean !== "boolean") {
        console.log("You need to pass a boolean to the getPrices call!");
        return;
    }
    for (let index = 0; index <= dishData.length - 1; index++){
        let finalprice;
        if (taxBoolean) {
            finalprice = dishData[index].price * tax;
        } else {
            finalprice = dishData[index].price;
        }
      console.log(`Dish: ${dishData[index].name} Price: $${finalprice}`);
}
    
}

//getDiscount();
// Task 2: Implement getDiscount()
function getDiscount(taxBoolean, guests) {
    getPrices(taxBoolean);
    // WRITE YOUR CODE HERE
    let discount = 0;
    if (guests > 0 && guests <= 30) {
    
        if (guests < 5) {
            discount = 5;
            //console.log(discount);
        } else {
            discount = 10;
        }
        if (taxBoolean == true) {
            console.log(`Discount is: $${discount}`);
            return;
        } else {
             console.log(`Discount is: $${discount}`);
        }
        
    } else {
        console.log("The second argument must be a number between 0 and 30");
        return;
    }
}

// Call getDiscount() with sample arguments
/**:
 * getDiscount(true, 2)  -> Should log dishes with 20% tax + "Discount is: $5"
 * getDiscount(false, 10) -> Should log dishes without tax + "Discount is: $10"
 * getDiscount()          -> Should trigger the defensive "You need to pass..." message
 */
getDiscount(true, 2);
getDiscount(false, 10);
