// function 

// number as a parameter and number as a return type 
function addA(x,y){
    return x + y
}
let q1 = addA(12,3)
console.log(q1)

// string as parameter and string as a written type 
function greet(name){
    return `hello ${name}`
}
let q2 = greet("chinmay")
console.log(q2)

// boolean as parameter and boolean as a return type
function canDrive(haveVehicle,age){
    if(haveVehicle && age >= 18){
        return true
    }
    else {
        false
    }
}
let q3 = canDrive(true,18)
console.log(q3)

// array as parameter and array as return type 
// define a array , wrt a function to add element to array and return arr

let fruits = ["apple","mango","banana"]
// fruits , arr
function addFriuts(arr){
    arr.push("orange")
    return arr
}
let q4 = addFriuts(fruits)
console.log(q4)

// object as a parameter and object as a return type

let info = {
    fullName:"chinmay",
    skills:["python","javascript","sql"]
}
// info ,  obj
// add property key and proper value to object using function
function addKV(obj){
    obj.langauge = "marathi"
    return obj
}
let q22 = addKV(info)
console.log(q22)

// map as a parameter and map as return type 

let map = new Map([
    [1,"admin"],
    [2,"manager"],
    [3,"captain"]
])

// map , mapB
//4:leader


function addRole(mapB){
    mapB.set(4,"leader")
    return mapB
}
let q7 = addRole(map)
console.log(q7)

// set as parameter and set as a return type

let setD = new Set([11,33,44])

function addValue(setP){
    setP.add(77)
    return setP
}
let q8 = addValue(setD)
console.log(q8)