

// program 4
// Escape characters
console.log("Hello\nwold")
console.log("I\tam\tlearning\tjs")
console.log("My name is 'chinmay'")
console.log('My name is "chinmay"')
console.log("iamlearning \b js ")// to confirm 
// "chinmay"

// program 5
// characterAt

let str = "javascript"
//  0    1    2    3   4    5   6   7  8
//  j    a    v    a   s    c   r   i  p
console.log(str.charAt(0))
console.log(str.charAt(4))
console.log(str.charAt(6))
console.log(str.charAt(-3)) // not work

let q1 = str.at(2)
console.log(q1)
let q2 = str.at(-3)
console.log(q2)

// //             0  1  2  3
// let numbers = [11,22,33,44]
// console.log(numbers.indexOf(22)) // 1
// console.log(numbers.at(1))  //22


// charcodeAt()
console.log("hello".charCodeAt(3))
let fn = "chinmay"
console.log(fn.charCodeAt(5)) // 97


// substring()
let str2 = "javascript"

console.log(str2.substring(0,4))
console.log(str2.substring(4))
console.log(str2.substring(4,2))
console.log(str2.substring(4,7))
//console.log(str2.substring(-4)) does not work

// Array  String  Object 
// program 6

let str3 = "Hellool"
let q22 = str3.indexOf('e')
let q23 = str3.indexOf('E')
let q24 = str3.indexOf('l')
let q25 = str3.indexOf('l',4)
let q26 = str3.lastIndexOf('l')
console.log(q22)
console.log(q23)
console.log(q24)
console.log(q25)
console.log(q26)


let str4 = "javascript"

let q27 = str4.includes("Java")
console.log(q27)

let q28 = str4.startsWith("J")
let q29 = str4.startsWith("java")
console.log(q28)
console.log(q29)

console.log(str4.endsWith("pt"))
console.log(str4.endsWith("Ipt"))

let info = ["chinmay","deshpande","7709192441"]
let q30 = info.join("-")
console.log(q30)

//["chinmay","deshpande","7709192441"]
let info2 = q30.split('-')
console.log(info2)

let str5 = "javascript"
// ["j","v","script"]
let q223 = str5.split("a")
console.log(q223)


let q44 =  "mitali"
//["mi","ali"]

