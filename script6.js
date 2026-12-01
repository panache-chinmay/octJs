

// logical operator 

// entity  <   entity --- comparison ----> true or false


// truth table 

//  && - AND

//   true     &&     true      -----> true 
//   false    &&     true      -----> false
//   true     &&     false     -----> false
//   false    &&     false     -----> false

console.log(2 === 2  &&  3 === 3)
console.log(1 == 0  && 2 == 2)
console.log(2 == 2 && 3 === '3')
console.log(2 == 1 && 3 === '3')

//  OR 

//true   ||   true    -----> true 
//false  ||   true    -----> true
//true   ||   false   -----> true
//false  ||   false   -----> false

console.log(2 == 2 || 3 == 3)
console.log(2 == 2 || 3 == 1)
console.log(2 == 1 || 3 == 3)
console.log(2 == 1 || 3 == 1)

// Not
// not operator

//!false  ---> true 
//! true  ---> false

console.log(!(2 == 2))
console.log(!(2 == 1))

// conditional statement 

// numT

// numT > 0 && numT <= 5    ------> 10 %  discount
// numT > 5 && numT <= 10   ------> 20 % discount
// numT > 10                ------> 30 % discount

// if(condition){
//     // statement
// }
// else {
//     // statement
// }

// let numT = 15
// if(numT > 0 && numT <= 5){
//     console.log("10 % discount")
// }
// if(numT > 5 && numT <= 10){
//     console.log("20 % discount")
// }
// if(numT > 10){
//     console.log("30 % discount")
// }


// program 2

// let numT2 = -17
// if(numT2 > 0 && numT2 <= 5){
//     console.log("5 % discount")
// }
// else if(numT2 > 5 && numT2 <= 10){
//     console.log("10 % discount")
// }
// else if(numT2 > 10){
//     console.log("30 % discount")
// }
// else {
//     console.log("incorrect input")
// }


// program 3

let marks = 56

// if(marks > 90){
//     console.log("Grade A")
// }
// if(marks >= 75){
//     console.log("Grade B")
// }
// if(marks >= 65){
//     console.log("Grade C")
// }

if(marks > 90){
    console.log("Grade A")
}
else if(marks >= 75){
    console.log("Grade B")
}
else if(marks >= 65){
    console.log("Grade C")
}
else {
    console.log("please try again ...")
}
