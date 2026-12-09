let students = ["Ada", "Bayo", "Chisom", "David", "Emeka"];
console.log(students[0]);
console.log(students.length);
console.log(students[3]);
console.log(students[students.length -3]);

//     BASIC ARRAY METHODS:
//Array Methods in Javascript, these are inbuilt function that are used to manipulate array
// Push Method (): Adds an item to the end of an array
students.push("Femi")
console.log(students);


// Pop Method(): Removes the last item from an arrays (datatypes)
students.pop()
console.log(students);

//shift()method: Removes the first item from an array.
students.shift()
console.log(students);

//unshift() method: Unshift adds an item to the begging of the array
students.unshift("Joel")
console.log(students)

// Higer Order Array Methods: These are array methods that takes functions are parametres.

/* forEach Method; This runs a function once every item in the array. . 
It's used when we want to do somthing with each item and you do not neeed a new list back.

*/ 

let fruits = ["Mango", "Orange", "Banana", "Pawpaw"];
fruits.forEach(function(fruits){
    console.log(`I Like ` + fruits);
});

fruits.forEach (fruits => console.log("I Love " + fruits));

let arrOfNums = [1, 2, 3, 4, 5, 6];
arrOfNums.forEach((num) => {
    console.log(num * 2);
})

/* MAP Method; This returns an array containing the result. this creates a NEW array by transforming
each item in the original array. The original array is not changed.

*/ 
let doubledNums = arrOfNums.map((num) => {
    return num * 2;
});
console.log(doubledNums);

let prices = [5000, 1200, 800, 3000];
//Add 7.5% VAT to every price
let priceWithVat = prices.map(function(price){
    return price * 1.075
});
console.log(`Original Prices ${prices}`)
console.log(`Prices Inclusive Of VAT ${priceWithVat}`);

/* Filter Methods; It creats or returnsa new array containing only the item(s) 
that passes the condition. Items
that fails the  conditions are left out.
*/
const studentScores = [22, 45, 78, 34, 67, 88, 92, 70];
const passingScores = studentScores.filter(function(score){
    return score >= 70;
});
console.log(passingScores);

const failingScores = studentScores.filter((Score)=> score < 70);
console.log(failingScores);

/* Find Methods; Returns the 1st item in the array that marches the results,
if nothing is found, it returns "Undefined"
*/  

let topStudent = studentScores.find(sc => sc > 70);
console.log(topStudent);

/* findindex; Returns the index position of the item that matches the condition and if their is
no condition that matches the condition, it returns "-1"
*/ 

