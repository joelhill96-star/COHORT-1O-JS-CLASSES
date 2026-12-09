let myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
console.log(myNumbers[0]) // Displaying 1st Number, returns 10
console.log(myNumbers[8]); //Displaying Last Number, returns 50
myNumbers.push(55); // Adds 55 to the array
console.log(myNumbers);
myNumbers.shift() // removes the 1st number in the array
console.log(myNumbers);
myNumbers.unshift(5)
console.log(myNumbers);
myNumbers.forEach((myNumbers)=>{ // Multiplies each number in the array by 3
console.log(`${myNumbers} Times 3 = ${myNumbers * 3}`)
});
let newNumber = myNumbers.map(function(numbs){ //Multiplies each array by 2 and returns the reults
    return numbs * 2
})
console.log(`New Prices ${myNumbers}`);

let qualifiedStudents = myNumbers.filter(function(Qualified){ //returns all array > 25
    return Qualified > 25
});
console.log(`Good to Go: ${qualifiedStudents}`);
let topNumber = myNumbers.find(Tp => Tp > 30);// Returns the first number > 30
console.log(topNumber);

let topNumberIndex = myNumbers.findIndex(Tp => Tp > 30);// Returns index position of 1st number > 30
console.log(topNumberIndex);

console.log(myNumbers);
console.log(myNumbers.length);