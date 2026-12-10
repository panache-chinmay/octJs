
// program 1
//              0         1         2      3
let names = ["sarika","chinmay","snehal","amol"]
console.log(names[0])
console.log(names[1])

let a = names[0]
let b = names[1]
let c = names[2]
let d = names[3]

console.log(a)
console.log(b)
console.log(c)
console.log(d)


// program 2

names = ["sarika","chinmay","snehal","amol"]

let [a1,a2,a3,a4] = names
console.log(a1)
console.log(a2)
console.log(a3)
console.log(a4)

names = ["sarika","chinmay","snehal","amol"]
let [s1,,,s2] = names
console.log(s1)
console.log(s2)

// program 2
//                  0                     1                 2
//               0        1        0         1        0        1
let states = [["pune","mumbai"],["ujjain","indore"],["jaipur","udaipur"]]
console.log(states[0][0])
console.log(states[1][1])
console.log(states[2][0])
let [[c1,c2],[c3,c4],[c5,c6]] = states
console.log(c3)
console.log(c4)

// program 3

let info = {
    firstName:"chinmay",
    lastName:"deshpande",
    age:34
}
// let fn = info.firstName
// let ln = info.lastName
// let ag = info.age
// console.log(fn)
// console.log(ln)
// console.log(ag)

let {firstName,lastName ,age} = info
console.log(firstName)
console.log(lastName)
console.log(age)

// program 4

let student = {
    firstN:"chinmay",
    lastN:"deshpande",
    parent:{
        mother:"kanchan deshpande",
        father:"shirish deshpande"
    }

 }
// console.log(student.parent.father)
// console.log(student.parent.mother)

let {firstN,lastN,parent:{mother,father}} = student
console.log(mother)
console.log(lastN)

// program 5
let students = [
    {
     firstName:"sarika",
     lastName:"pansare"   
    },
    {
     firstName:"sarika2",
     lastName:"pansare2"
    }

]

let [{firstName:f1,lastName:l1},{firstName:f2,lastName:l2}] = students
console.log(f1)
console.log(l2)

// program 6

let chinmay = {
    fullName:"chinmay deshpande",
    lastName:"deshpande",
    skills:["python","c","agentic AI"]
}
let {fullName,skills:[h1,,h3]} = chinmay
console.log(h3)

