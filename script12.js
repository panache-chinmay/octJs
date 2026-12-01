

// array


let numbers = [11,22,33,44,55]
console.log(numbers)
console.log(typeof numbers)

let names = ["chinmay","sarika","sonali","ram"]
console.log(names)

let info = ["ninad","dani",7709192441,true]
console.log(info)
console.log(typeof info)

// object 
// properties and methods 
//                 0          1       2        3
let countries = ["india","srilanka","cuba","pakistan"]
console.log(countries[0])
let q1 = countries[0]
let q2 = countries[1]
let q3 = countries[2]
let q4 = countries[3]

console.log(q1)
console.log(q2)
console.log(q3)
console.log(q4)

countries[0] = "bharat"
console.log(countries)

// program 2
//             0         1       2       3
countries = ["india","srilanka","cuba","pakistan"]
// length number of elements of array 
let q5 = countries.length
console.log(q5)
console.log(countries.length - 1)// 3
//countries.length - 1 is always last index

// program 3

//             0          1        2      3
let fruits = ["apple","chikoo","mango","banana"]

for(let i = 0 ; i < fruits.length ; i++ ){//1  // 2 // 3 // 4
    console.log(i) // 0 // 1 // 2 // 3 --- index
    console.log(fruits[i]) // element of array
}
//           0       1       2       3
fruits = ["apple","chikoo","mango","banana"]
for(let i = fruits.length -1 ; i  >= 0 ; i--){
    //console.log(i)
    console.log(fruits[i])
}

fruits = ["apple","chikoo","mango","banana"]

let i1 = 0

while(i1 < fruits.length){
    //console.log(i1)
    console.log(fruits[i1])
    i1 = i1 + 1
}

let i2  = fruits.length -1
while(i2 >= 0){
    //console.log(i2)
    console.log(fruits[i2])
    i2 = i2 - 1 
}