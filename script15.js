
// map()
//                 0    1   2    3
let birthYear = [2000,2001,2003,2004]
// [26,25,24,23]
console.log(birthYear)

let q1 = birthYear.map(function(el,index,arr){
    //console.log(el,index,arr)
    return 2026 -el
})
console.log(q1)

let numbers = [1,2,3,4,5,6,7,8,9,10]
let q2 = numbers.map(function(el){
    return el * 2
})
console.log(q2)

let cities = ["PUNE","MUMBAI","NAGPUR"]
// ["PUNE-IN","MUMBAI-IN","NAGPUR-IN"]
let q3 = cities.map(function(el){
    return el+" IN"
})
console.log(q3)

// filter()

let marks = [89,70,60,74,66,80]
let q4 = marks.filter(function(el,index,arr){
    return el > 70
})
console.log(q4)

let transactions = [89,90,-75,66,-77,88,-99]
let withdrawl = transactions.filter(function(el,index,arr){
    return el < 0
})
console.log(withdrawl)

let deposit = transactions.filter(function(el,index,arr){
    return el > 0
})
console.log(deposit)

let names = ["abhishek","abhisha","ankit","chinmay","sarika","mayuri","abhilasha"]

let q5 = names.filter(function(el){
    return el.startsWith("a")
})
console.log(q5)

// reduce
let numA = [11,22,33]
let sum = 0
for(let i = 0 ; i < numA.length ; i++){
    //console.log(i)
    //console.log(numA[i])
    sum  = sum + numA[i]
    //      0   +   11   -----> 11
    //      11  +   22  ------> 33
    //      33  +   33  ------> 66
}
console.log(sum)

//numA.reduce(fn(acc,el,index,arr){},0)
let q6 = numA.reduce(function(acc,el,index,arr){
    return acc + el // 33
},5)
console.log(q6)

// forEach()
//                 0         1          2
let countries = ["India","Srilanka","Bangladesh"]

countries.forEach(function(el,index,arr){
    console.log("welcome to "+el)
})

// find()

let totals = [14,55,66,22,34,55,66]
let q7 = totals.filter(function(el,index,arr){
    return el > 30
})
console.log(q7)

let q8 = totals.find(function(el,index,arr){
    return el > 30
})
console.log(q8)

// findIndex()
let q9 = totals.findIndex(function(el,index,arr){
    return el > 30
})
console.log(q9)

// every()

let ns = [44,55,22,33,44,55,66,88]
let q10 = ns.every(function(el,index,arr){
    return el > 10
})
console.log(q10)
//some()
let q11 =  ns.some(function(el,index,arr){
    return el > 600
})
console.log(q11)