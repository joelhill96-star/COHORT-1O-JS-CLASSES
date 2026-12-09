let i =1
for(let i =1; i <= 5; i++){
    console.log(i);
}

for (let x = 0; x<= 12; x++){
    console.log("count: = " + x);
}

for(let y = 0; y <= 20; y++){
    console.log(`2 Times Table  ${y} = ${y * 2}`);
}
for (let z = 0; z <= 10; z++){
    console.log(z);
}

let arrayofNames =["Esther", "John", "Josh", "Titi"]
console.log(arrayofNames[0])
console.log(arrayofNames[1])
console.log(arrayofNames[2])
console.log(arrayofNames[3])
console.log(arrayofNames.length)
console.log(arrayofNames)
console.log(arrayofNames[2]);

for(let names = 0; names < arrayofNames.length; names++){
    console.log(arrayofNames[names]);

}
let arrayOfItems = ["Rice", "Beans", "Garri", "Yam", "Soyabean", "Onion"]

for(let items = 0; items<arrayOfItems.length; items++){
    console.log(`Items Needed: ${arrayOfItems[items]}`)
    console.log(`And Final Item of the list should be:${arrayOfItems[arrayOfItems.length -5]}`);

}

// This is the long proceedure WITHOUT LOOPING
let arrayOfFoodStuffs = ["Rice","Bean", "Garri", "Onion"]
console.log(`I Need ${arrayOfFoodStuffs[0]}`)
console.log(`I Need ${arrayOfFoodStuffs[1]}`)
console.log(`I Need ${arrayOfFoodStuffs[2]}`)
console.log(`I Need ${arrayOfFoodStuffs[3]}`)
 
for(let items = 0; items < arrayOfFoodStuffs.length; items++){
    console.log(`I Need ${arrayOfFoodStuffs[items]}`)
}

// WHILE LOOP
let attempts = 0
while (attempts < 3){
    console.log(`You have few more login attemp: ${attempts +1}`);
    attempts++
}

let number = 10
while(number >= 0){
   console.log(number)
   number--
}

let count = 1
while(count <= 12){
     console.log(`5 Times ${count} = ${5 * count}`)
    count++
}

let students = ["Esther", "Adebimpe", "Josh", "Tit", "Dominion", "Clinton"]

i = 0
while(i  < students.length){
    console.log(students[i])
    i++
}

let b = 0;
while(b < 10){
    console.log(`How many do we have in the loop?${b}`);
    b++;
}
