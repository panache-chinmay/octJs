
// program 1
//                0     1    2   3
let birthYear = [1989,1990,1991,1992]
let ages = [] //[]
// [37,36,35,34]
console.log(birthYear)

for(let i = 0 ; i < birthYear.length ; i++){
    //console.log(i)
    //console.log(birthYear[i])
    //console.log(2026 - birthYear[i])
    ages.push(2026 - birthYear[i])

}
console.log(ages)

// map(fn)

// program 2
//            0     1    2   3
birthYear = [1989,1990,1991,1992]

let arr = birthYear.map(function(el,index,arr){
    //console.log(el,index,arr)
    return 2026 - el
})
console.log(arr)

let numbersQ = [11,22,33,44]

// [21,32,43,54]

let arr2 = numbersQ.map(function(el){
    return el + 10
})
console.log(arr2)


// program 2
//           0   1  2  3  4
let marks = [92,54,67,88,75]
//[92,88,75]
let aboveE75 = [] // [92,88,75]

for(let i = 0 ; i < marks.length ; i++){
    //console.log(i)
    //console.log(marks[i])
    if(marks[i] >= 75){
        aboveE75.push(marks[i])
    }
}
console.log(aboveE75)

marks = [92,54,67,88,75]
let arr3 = marks.filter(function(el,index,arr){
    //console.log(el,index,arr)
    return el >= 75
})
console.log(arr3)


let transactions = [90,100,-100,90,-80,34,55.66]

let deposit = transactions.filter(function(el,index,arr){
    return el > 0
})
console.log(deposit)


let withdrawl = transactions.filter(function(el,index,arr){
    return el < 0
})
console.log(withdrawl)

