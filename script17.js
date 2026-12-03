
// string 


// let namee  = "john"
// console.log(namee)
// console.log(typeof namee)

// let name2 = 'chinmay'
// console.log(name2)
// console.log(typeof name2)

// let name3 = `john`
// console.log(typeof name3)
// console.log(typeof name3)

// let message = ` welcome 
// to 
// Javascript
// `
// console.log(message)

// // program 2
// // Strings are immutable

// let city = "pune"
// //              0       1          2
// let cities = ["pune","mumbai",'bangalore']
// // 0123
// //"pune"
// console.log(city[0])

// city[1] = "p"
// console.log(city)

// city = "mumbai"

// // console.log(cities[1])
// // cities[1] = "nagpur"
// // console.log(cities)

// // program 3


// let city2 = "mumbai"
// //  0  1  2   3  4  5
// //  m  u  m   b  a  i
// console.log(city2.length)

// for(let i = 0 ; i < city2.length;i++){
//     //console.log(i)
//     console.log(city2[i])
// }

// for(let i = city2.length -1 ; i >= 0 ; i--){
//     //console.log(i)
//     console.log(city2[i])
// }

// city2 = "mumbai"

// let i2 = 0
// while(i2 <= city2.length){
//     console.log(city2[i2])
//     //i2 = i2 + 1
//     // i2 += 1
//     i2 ++
// }

// let i3 = city2.length - 1
// while(i3 >= 0){
//     //console.log(i3)
//     console.log(city2[i3])
//     i3 = i3 - 1
// }

// program 3

// string   +   string  -----> string 
// number   +   string  -----> string 
// string   +   number  -----> string 
// number   +   number  -----> number


let a1 = 10
let a2 = 5
let a3 = "hello"


console.log(a1 + a2 + a3)

// number + number + string
//   10   +  5    + hello
//       15 + hell0
//         "15hello"


a1 = 10
a2 = 5
a3 = "hello"

console.log(a3 + a1 + a2)
// string + number + number
// hello + 10 + 5
//  "hello10" + 5
   // "hello105"
console.log(a1+a3+a2)
let fn = "chinmay"
let ln = "deshpande"

// "My firstname is chinmay and lastname is deshpande"
// old way - contact 

console.log("My firstname is "+fn+" and lastname is " +ln)
// string interpolation
console.log(`My firstname is ${fn} and lastName is ${ln}`)
console.log(`${4 + 4}`) // output will be string 8

// methods
// uppercase()
let firstN = "ninad"
let q1 = firstN.toUpperCase()
console.log(q1)

// lowercase()
let lastN2 = "Dani"
let q2 = lastN2.toLowerCase()
console.log(q2)

// javascript 
//  0      1      2      3     4     5     6    7     8     9
//  j      a      v      a     s     c     r    t     p     t
// -10    -9     -8     -7    -6    -5    -4   -3    -2     -1

let subject = "javascript"
//subject.slice(startIndex, endIndex(not included))
console.log(subject.slice(2))
console.log(subject.slice(2,8))
console.log(subject.slice(2,-1))
console.log(subject.slice(-10,-1))
console.log(subject.slice(-1,-10))
console.log(subject.slice(-5))

//claim-001
//claim-002
let q3 = "claim-002"
console.log(q3.slice(-3))