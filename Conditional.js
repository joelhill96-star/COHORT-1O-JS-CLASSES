  //if statement
  let age = 20;
  if (age >18){
    console.log("Your are an adult");
  } else {
    console.log("You are a minor");
  }

  let score = 40;

  if(score >= 70){
    console.log("Grade A");
  }else if(score >= 60){
    console.log("Grade B");
  }else if(score >= 50){
    console.log("Grade C");
  }else{
    console.log("Grade F");
  }


  let signUpName = "Somadina";
  let signUpPassword = "Onyeeze123";
  if(signUpName === "Somadina" && signUpPassword === "Onyeeze123"){
    console.log(`Welcome ${signUpName}`);
  }else if (signUpName !== "Somadina"){
    console.log("Wrong UserName");
  }else if (signUpPassword !== "Onyeeze123"){
    console.log("Wrong Passowrd");
  }else{
    console.log("Invalid Credential");
    
  }

  let votersCard= true
  let citizen= true

  if(votersCard && citizen){
console.log("You are eligible to vote");
  }else if(!votersCard){
    console.log("Get a votersCard");
  }else if(!citizen){
    console.log("Get the right citizenship");
  }else {
    console.log("You are not eligible to vote");
  }

  let price = 10000
  let discount = 2000
  console.log("Actual Price =", price-discount);

  /* This particular condition will print male if it's met and female if not
  and else the "Gray"
   */
  
let gender = "Male"
if(gender === "Male"){
console.log("You are a Male");
}else if(gender!== "Male"){
  console.log("You are a Female");
}else{
  console.log("Invalid Gender");
}



let birthAge = 18;
    let arrayOfNames = ["Joel", "Regina", "Chimamanda", "Obinna"];
    for(let i = 0; i <arrayOfNames.length; i++){
    if(birthAge < 0 ){
        console.log(`Invalid Age Declaration ${arrayOfNames[i]}`);
    }else if(birthAge >= 18){
        console.log(`You're An Adult ${arrayOfNames[i]}`);
    }else{
        console.log(`You're A Minor ${arrayOfNames[i]}`);
    }
}