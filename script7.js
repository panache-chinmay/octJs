// program 1
let a = 10
let b = 15
if(a > b){
    console.log("a is greater")
}
else {
    console.log("b is greater")
}
// tenary operator
// condition ? statement 1 : statement 2
a > b ? console.log("a is greater"):console.log("b is greater")


// program 2
let age = 17
let q11 = age >= 18 ? "can drive":"cannot drive"
console.log(q11)

// program 3

let q1 = 10
let q2 = 50
let q3 = 200

if(q1 > q2 && q1 > q3){
    console.log("q1 is greater")
}
else if(q2 > q1 && q2 > q3){
    console.log("q2 is greater")
}
else {
    console.log("q3 is greater")
}

// switch case 
// one input and multiple outcomes


// program 5 
// switch case without break statement

// let city = "udaipur"
// switch(city){
//     case "pune":
//         console.log("MH")
//     case "indore":
//         console.log("MP")
//     case "udaipur":
//         console.log("RJ")
//     default:
//         console.log("incorrect with name")
// }


// program 2
// switch case with break statement 

let city2 = "indore"
switch(city2){
    case "pune":
        console.log("MH")
        break
    case "indore":
        console.log("MP")
        break
    case "udaipur":
        console.log("rj")
        break
    default:
        console.log('incorrect city name')
}

// program 8
// switch case with multiple case
let city3 = "nagpur"
switch(city3){
    case "pune":
    case "nagpur":
        console.log("MH")
        break
    case "udaipur":
    case "jaipur":
        console.log("RJ")
        break
    case "indore":
    case "ujain":
        console.log("MP")
        break
    default:
        console.log("incorrect city name")
}

// program 8

let t1 = 10
let t2 = 50
let t3 = 200


let flag = true

switch(flag){
    case t1 > t2 && t1 > t3:
        console.log("t1 is greater")
        break
    case t2 > t1 && t2 > t3:
        console.log("t2 is greater")
        break
    default:
        console.log('t3 is greater')

}












