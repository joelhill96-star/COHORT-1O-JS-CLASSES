// MOVIE TICKETS PRICI"N1000 Delivery Fee"G;

let age = 18
if (age >= 18){
    console.log("Ticket Price 12500");
}else if(age >= 12){
    console.log("Ticket Price 1500");
}else if(age >= 0){
    console.log("Ticket Price 1000")
}else{
    console.log("Invalid Entered");
}
let Temperature = 30
if(Temperature >= 30){
    console.log("it's Hot");
}else if(Temperature <= 30){
    console.log("The weather is warm");
}else{
    console.log("It's Cold");
}

let Order = 50000
if(Order >= 50000){
    console.log("Free Delivery");
    }else if(Order >=20000 && Order <=49999){
        console.log("N1000 Delivery Fee");
    }else{
        console.log("N2000 Delivery Fee");
    }
    

    let ServiceYear = 10
    if(ServiceYear >= 10){
        console.log("20% Bonus");
    }else if(ServiceYear >= 5 && ServiceYear <= 9){
        console.log("10% Bonus");
        }else{
            console.log("No Bonus");
        }

let WaterLevel = 19
if(WaterLevel >= 0 && WaterLevel <= 20){
    console.log("WaterLevel Is Low");
}else if(WaterLevel >= 21 && WaterLevel <= 70){
    console.log("WaterLevel Is Moderate");
}else if(WaterLevel >=71 && WaterLevel <= 100){
    console.log("Water Tank Is Almost Full");
}else{
    console.log("Invalid Water_Level");
}


//Arrow:
      const multiply3 = (a, b) => a * b;

// arrow functions with one line
const oneLine = (name) => `Hi!!! ${name}`
//arrow functions with one parameter
const double = num => num * 2;

console.log(multiply3(4,5))
console.log(online("Joel"))
console.log(double(4))