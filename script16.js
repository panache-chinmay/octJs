

// array --->
//             0         1       2        3
let fruits = ["apple","banana","chikoo","orange"]
console.log(fruits[0])

// properties 
console.log(fruits.length) // 4

// push()

let q1  = fruits.push("banana")
console.log(fruits) //["apple","banana","chikoo","orange","banana"]
console.log(q1) // 5

let q2 = fruits.unshift("jackfruit")
console.log(q2)
console.log(fruits)

// program 2 
//                   0          1         2         3
let vegetables = ["cabbage","brinjal","tomato","cauliflower"]
console.log(vegetables)
let q3 = vegetables.pop()
console.log(q3)
console.log(vegetables)

let q4 = vegetables.shift()
console.log(q4)
console.log(vegetables)

// program 3
vegetables = ["cabbage","brinjal","tomato","cauliflower"]
let q5 = vegetables.includes("Cabbage") // boolean
console.log(q5)

// program 4
//          0        1        2       3      4      5      6
animals = ["tiger","lion","tiger","rabbit","snake","dog","tiger"]
let q6 = animals.indexOf('tiger')
let q7 = animals.indexOf('tiger',1)
let q8 = animals.lastIndexOf('tiger')
console.log(q6)
console.log(q7)
console.log(q8)

// program 5
let q9 = animals.at(3)
console.log(q9)


let q10 = [11,22,33]
let q11 = [33,44,55]
let q12 = q10.concat(q11)
console.log(q12)

//
let info = ["chinmay","deshpande",7709192441]
let q13 = info.join(" ")
console.log(q13)


let birthYear = [1989,1990,1991,1992]
let q14 = birthYear.map(function(el,index,arr){
    return 2025 - el
})
console.log(q14)

let marks = [44,55,66,22,33,55]
let q15 = marks.filter(function(el,index,arr){
    return el > 50
})
console.log(q15)


let nums = [11,22,33]
let q16 = nums.reduce(function(acc,el,index,arr){
    return acc + el //66
},0)


let cities = ["nagpur","pune","banglore"]
cities.forEach(function(el,index,arr){
    console.log('welcome ',el)
})


//       0   1  2  3  4  5
marks = [44,55,66,22,33,55]
let q17 = marks.filter(function(el,index,arr){
    return el > 50
})
console.log(q17)

let q18 = marks.find(function(el,index,arr){
    return el > 50
})
console.log(q18)


let q19 = marks.findIndex(function(el,index,arr){
    return el > 50
})
console.log(q19)

marks = [44,55,66,22,33,55]
let q20 = marks.every(function(el,index,arr){
    return el > 10
})
console.log(q20)

let q21 = marks.some(function(el,index,arr){
    return el > 500
})
console.log(q21)

//slice()

//              0  1  2  3  4  5  6  7  8
let numbersA = [11,22,33,44,55,66,77,88,99]
//             -9 -8 -7 -6 - 5 -4 -3 -2 -1
//slice(startIndex,EndIndex(not included))
let s1 = numbersA.slice(2)
console.log(s1)
console.log(numbersA.slice(2,8))
console.log(numbersA.slice(2,-2))
console.log(numbersA.slice(2,-2))
console.log(numbersA.slice(-8,-2))
console.log(numbersA.slice(-8,8))
console.log(numbersA.slice(-3))
console.log(numbersA.slice(-3,-6))
//splice()
//              0           1      2     3        4        5
let namesB = ["chinmay","shirish","ram","rahul","sandeep","sameer"]
//              -6        -5        -4    -3       -2        -1
// namesB.pop()
// namesB.shift()
// console.log(namesB)

//namesB.splice(startIndex,numberOfElementsTobeDeleted,rep1,rep2)

// let r1 = namesB.splice(1,2)
// console.log(r1)
// console.log(namesB)

// namesB.splice(2,1)
// console.log(namesB)
namesB.splice(2,2,"mike","jack")
console.log(namesB)

//flatmap()

// fill()


//        0 1 2 3 4 5 6 7 8 9
let nQ = [1,2,3,4,5,6,7,8,9,10]
//nQ.fill("elementToReplace",startIndex,EndIndex)
// nQ.fill("@",2)
// console.log(nQ)
nQ.fill("@",2,6)
console.log(nQ)