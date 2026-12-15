
let setA = new Set([11,22,33,44,55,44])
console.log(setA)
// number of elements 

let setB = new Set([11,22,33,44,55])
console.log(setB.size)

let q1 = setB.has(11)
console.log(q1)

// setB.clear()
// console.log(setB)

setB.add(77)
console.log(setB)

setB.delete(77)
console.log(setB)

setB.forEach(function(val){
    console.log(val)
})

// setB.keys()
// setB.value()
// setB.entries()