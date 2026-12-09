//Global Scope
let schoolfees;
const payfees = ()=>{
schoolfees = 5000
return schoolfees

}

console.log(payfees())
console.log("This is school Fees = " + schoolfees)

// Local Scope
 const payFees2 = () => {
    let schoolfees2 = 5000
    return schoolfees2

}
console.log(payFees2());

