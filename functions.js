// Functions WITHOUT params
function add(){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)
}


//Fuctions WITH params
function add2(a , b){
    let c = a + b
    console.log(c)
}

function displayName(name){
    console.log(`Nde'ewo ${name}`)

}
displayName("Joel")
displayName("James")
displayName("Sam")
displayName("Chucks")

// CLASSWORK:

function digits (a , b){
    let c = a - b
    let d = a / b
    let e = a * b
    let f = a % b
console.log(c)
console.log(d)
console.log(e)
console.log(f)

}
digits (20, 5)

//function greet(name){
 //   console.log(name)
   // return `WELCOME TO OUR SITE DEAR ${name}`

//}

console.log(greet("Joel"))
console.log(greet("Regina"))
console.log(greet("Chimamanda"))

//function ageChecker(age){
    if(age >=18){
        return "You be Old Man"
    }else{
        return "Small Pikin"

    }


console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(18))
console.log(ageChecker(24))



// Function expression and declaration
const greet = function(name) {
       return "Hi " + name;
};

//ARROW FUNCTION
//Regular:
function multiply(a, b) { return a * b; }

//Expression: 
const multiply2 = function(a, b) { return a * b; };

//Arrow:
      const multiply3 = (a, b) => a * b;

// arrow functions with one line
const oneline = (name) => `Hi!!! ${name}`;
//arrow functions with one parameter
const double = num => num * 2;

console.log(multiply3(4,5));
console.log(oneline("Joel"));
console.log(double(4));
   
const grader =(score) =>{
    if(score >=70){
        return "grade A"
    }else if(score >= 50){
        return "Grade B"
    }else if(score >= 30){
        return "Grade C"
    }else{
        return "Grade F"
    }
}
console.log(grade(70))
console.log(grade(2))
console.log(grader(44))
console.log(grader(23))