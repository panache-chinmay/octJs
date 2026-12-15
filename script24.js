// array 

// CRUD operation 
// C
// R
// U
// D
// loop 
// Properties and methods


// Map()
let info = {
    // property key:property valye
    firstName: "chinmay",
    lastName: "deshpande",
    age: 23,
    1: 34
}
// Object key is always a string


// Map key can be any data type
let mapA = new Map()
console.log(mapA)
mapA.set(1, "admin")
mapA.set(true, "customer")
mapA.set([11, 22, 33], "marks")
mapA.set({ fn: "chinmay", ln: "deshpande" }, "fullName")
console.log(mapA)

let mapB = new Map([
    [1, "admin"],
    [2, "customer"],
    [3, "manager"],
    [4, "leader"],
    [5, "captain"]
])

console.log(mapB.size)
console.log(mapB)


let mapC = new Map()
console.log(mapC.size)

// duplicate not allowed
// set()
mapC.set(1, "admin")
mapC.set(2, "admin2")
mapC.set(3, "admin3")
mapC.set(4, "admin4")
console.log(mapC)
// program 2

let r1 = mapC.has(1)
console.log(r1)
console.log(mapC.size)

// forEach()
mapC.forEach(function (v, k) {
    console.log(v, k)
})

// mapC.clear()
// console.log(mapC)

mapC.delete(2)
console.log(mapC)

for (let key of mapC.keys()) {
    console.log(key)
}
for (let val of mapC.values()) {
    console.log(val)
}
for (let [k, v] of mapC.entries()) {
    console.log(k, v)
}


const students = [
    {
        namee: "rahul",
        salary: 10009
    },
    {
        namee: "rahul2",
        salary: 10001
    },
    {
        namee: "rahul",
        salary: 10002
    }
]
console.log(students)

let q11 = students.reduce(function(acc,el){
    //       10009 > 0
     acc = el.salary > acc ? el.salary:acc
    // condition > statement1 : statement2
    return acc
},0)
console.log(q11)