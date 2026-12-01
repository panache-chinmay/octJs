// map()
// filter()
// reduce()
// forEach()
// find()
// findIndex()
// some()
// every()

// program 1
//                0     1   2    3
let birthYear = [1989,1990,1991,1992]
console.log(birthYear)
// [37,36,35,34]
let q1 = birthYear.map(function(el,index,arr){
    return 2026 - el
})
console.log(q1)
let numbers = [1,2,3,4,5,6,7,8,9,10]
//[2,4,6,8,10,12,14,16,18,20]
let q2 = numbers.map(function(el,index,arr){
    return el * 2
})
console.log(q2)

// program 2
let marks = [23,44,55,66,22,33,44]
//[55,66]

let above50 = marks.filter(function(el,index,arr){
    return el > 50
})
console.log(above50)


// program 3
//          0  1  2
let nums = [11,22,33]  // 66
let sum = 0
for(let i = 0 ; i < nums.length ; i++){
    //console.log(i)
    //console.log(nums[i])
    //     0   +   11    ----> 11
    //     11  +   22    ----> 33
    //     33  +   33    ----> 66
    sum = sum + nums[i]
}
console.log(sum)

//nums.reduce(fn,0) // 0 is accumulator value 
let q3 = nums.reduce(function(acc,el,index,arr){
    return el + acc // 71
},5)
console.log(q3)

// program 4

//forEach()
//              0        1         2
let cities = ["pune","mumbai","banglore"]
cities.forEach(function(el,index,arr){
    console.log("welcome "+ el)
})



// find()
//              0 1  2  3   4  5
let numbersB = [9,44,55,66,77,33]
let q5 = numbersB.filter(function(el,index,arr){
    return el > 50
})
// [55,66,77]

let q6 = numbersB.find(function(el,index,arr){
    return el > 50
})
console.log(q6)

// findIndex()

let q7 = numbersB.findIndex(function(el,index,arr){
    return el > 50
})
console.log(q7)

// program 5
// every()

let numbersC = [33,44,22,33,44,66]
let q8 = numbersC.every(function(el,index,arr){
    return el > 20
})
console.log(q8)

// some()
let q9 = numbersC.some(function(el,index,arr){
    return el > 600
})
console.log(q9)
