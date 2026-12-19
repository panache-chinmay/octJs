

// function declaration

function addA(x,y){
    return x + y
}
let q1 = addA(12,4)
console.log(q1)
// function expression 
let addB = function(x,y){
    return x + y
}
let q2 = addB(12,4)
console.log(q2)

// arrow function 
// let addC = (x,y)=>{
//     return x + y
// }
// let q3 = addC(12,4)
// console.log(q3)


let addC = (x,y)=>  x + y
// statement 1 - block and return keyword can be skipped
let q3 = addC(12,4)
console.log(q3)

// only 1 parameter

let addD = x =>  x + x
// statement 1 - block and return keyword can be skipped
let q4 = addC(12)
console.log(q4)

let marks = [11,22,33,44,66,33,44,56,66]
let q12 = marks.filter(el => el > 30)
console.log(q12)


// function as a parameter  


// let addN = function(x,y){
//     return x + y
// }
// let q22 = addN(12,3)
// console.log(q22)
// console.log(addN)

// let a = 10
// console.log(a)
// // calling the function
// addN(12,4)


let addCA = function(x,y){
    return x + y
}
// console.log(addCA) // function definition
// console.log(addCA(12,3)) // calling the function

function additionCA(fn,x,y){

//     let fn = function(x,y){
//     return x + y
// }
// x = 10
// y = 30

    let r1 = fn(x,y)
    return r1
}
let r2 = additionCA(addCA,10,30)
console.log(r2)


let addS = function(x,y){
    return x - y
}

function Subtraction(fn,x,y){
    // let fn = 
    // function(x,y){4
    // return x - y
    // }
    // x = 10
    // y = 4

    let s1 = fn(x,y)
    return s1
}
let s2 = Subtraction(addS,10,4)
console.log(s2)


// function as a return type 


function addition(){
    let a = 10
    let b = 5
    return function(){
        return a + b
    }
    
}
let e2 = addition()
console.log(e2)
let q32 = e2()
console.log(q32)