

let info = ["chinmay",'deshpande',34,44]

let info2 = {
    firstName:"chinmay",
    lastName:"deshpande",
    age:34,
    rollNo:90
}
console.log(info2)

// does object stores the value by index ?? no


// let fruits = ["apple","mango","banana","orange","grapes"]

// console.log(fruits[0])
// fruits[0] = "Apple"
// fruits.push("Chikoo")
// fruits.unshift("Grapes")
// fruits.pop()
// fruits.shit()
// fruits.splice(1,2)

let info3 = {
    firstName:"chinmay",
    lastName:"deshpande",
    age:23,
    rollNo:234
}

//retrive
console.log(info3.firstName)
console.log(info3['age'])

info3.firstName = "chinmay1"
info3['age'] = 56

info3.language = "marathi"
info3['city'] = "pune"
console.log(info3)