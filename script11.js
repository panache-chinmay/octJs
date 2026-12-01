
// methods 

// gym()
// action ---> excercise
// return ---> good health 
// push()
// action - adds the element to end of array
// return - new length of array


// push()
let names = ["chinmay","sarika","ninad"]
let q1 = names.push("amol") // 4
console.log(q1)
console.log(names)

// unshift()

let cities = ["pune","mumbai","delhi","banglore"]
let q2 = cities.unshift("nagpur")
console.log(q2)
console.log(cities)

// pop()
let numbers = [1,22,333,4444,55555]
let q3  = numbers.pop()
console.log(q3)
console.log(numbers)

// shift()
//                0        1           2         3
let countries = ["india","pakistan","srilanka","bangladesh"]
let q4 = countries.shift()
console.log(q4)
console.log(countries)

// push()
// unshift()
// pop()
// shift()
// includes()

let states = ["MH","KN","TN","HYD"]
let q5 = states.includes("Mh")
console.log(q5)



let numbersA = [11,22,33,44,55]
let numbersB = [66,77,88,99,100]
let numbersC = numbersA.concat(numbersB)
console.log(numbersC)
let numberD = numbersB.concat(numbersB)


//              0        1       2        3       4         5      6         7      8
let fruits = ["apple","mango","banana","orange","grapes","mango","grapes","apple","apple"]
let q7 = fruits.indexOf("apple")
let q8 = fruits.indexOf("apple",1)
let q9 = fruits.lastIndexOf('apple')
let q10 = fruits.indexOf("Apple")
console.log(q7)
console.log(q8)
console.log(q9)
console.log(q10)

//   at()               0          1        2       3
let vegetables = ["carrot","brinjal","tomato","potato"]
let q11 = vegetables.at(9)
console.log(q11)


let n = [11,22,33,44,55]
let m = n.reverse()
console.log(m)

let fruitsC = ["apple","mango","banana","grapes"]
let k = fruitsC.sort()
console.log(k)