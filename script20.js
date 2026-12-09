
// object 

const employee = {
 // property key:property value   
    name:"chinmay",
    age:37,
    designation:"Automation Engineer",
    isActive:true
}
console.log(employee)
console.log(employee)

// 
let r1 = Object.keys(employee).length
console.log(r1)
let r2 = Object.values(employee)
console.log(r2)

// program 2 
// object literal 

let info = {
    name:"john",
    age:30
}
console.log(info)

// object constructor

//Object is class


// let sarika  = new Object()
// sarika.fn = "sarika"
// sarika.ln  = "pansare"
// sarika.language = "marathi"
// sarika.city = "pune"
// console.log(sarika)

// object allows duplicate keys ??
let mahesh = {
    fn:"mahesh",
    ln:"kale",
    fn:"mahesh K"
}
console.log(mahesh)

// object literal 
let info2 = {
    fn:"snehal",
    ln:"bhosale"
}

let info3  = new Object()
info3.fn = "mitali"
info3.ln = "vilayatkar"
console.log(info3)


// program 4
// Object.create()
let info4 = Object.create({})
console.log(info4)
info4['fn'] = "ankita"
info4.ln = "sharma"
console.log(info4)


let info5 = {

    firstName:'chinmay',
    lastName:"deshpande",
    rollNo:45,
    age:36

}
// retrive  - dot notation and bracket notation
console.log(info5.firstName)
console.log(info['lastName'])

// update  - dot notation and bracket notation
info5.firstName = "kunal"
info5['lastName'] = "deshmukh"
// add  -   dot notation and bracket notation
info5.city  = "pune"
info5['country'] = "india"
console.log(info5)
// delete - dot notation and bracket notation
delete info5.firstName
delete info5.lastName
console.log(info5)


// looping over object
//            0           1       2
let names = ["ankita","chinmay","ninad"]

for(let i = 0 ; i < 3 ; i++){ //1 //2 // 3
    //console.log(i) // 0 // 1 // 2
    console.log(names[i])
}

let info7 = {
    fn:"sarika",
    ln:"pansare",
    ag:26,
    rollNo:45
}
// dot notation will not work inside the object
for(let key in info7){
    //console.log(key)
    console.log(info7[key])
}