
let a = 10
console.log(a)
// array of numbers
//             0   1  2  3
let numbers = [11,22,33,44]
console.log(numbers)
console.log(numbers[0])
console.log(numbers[1])

// array of string
//              0         1      2      3      4
let names = ["chinmay","sarika","ram","sham","satish"]
console.log(names)

// mixed array
let mixedArray = ["chinmay","deshpande",12,33,true]

// in js everthing is object 
// properties and methods 

// person 
// properties - age , color , weight , height 
// methods - walk() , talk()


// vehicle
// properties - license number ,color , type , regNo
// methods - start() , stop()

// bank acc
// properties - accNo , accName , IFSC code 
// methods - deposit() , withdrawl()

//              0        1       2       3
let fruits = ["apple","mango","banana","grapes"]
console.log(fruits[0])
console.log(fruits[1])
console.log(fruits[2])
console.log(fruits[3])
console.log(fruits.length)
console.log(fruits.length-1) // is always lastindex


// program 3
//              0       1        2        3        4
let cities = ["pune","nagpur","wardha","chennai","goa"]
console.log(cities.length)

for(let i = 0 ; i < cities.length ; i++){ //1 // 2 // 3 // 4 // 5
    //console.log(i) // 0 // 1 // 2 // 3 // 4
    console.log(cities[i])
}

// program 4
//               0         1      2       3       
let country = ["india","china","cuba","srilanka"]


let i1 = 0
while(i1 < 4){
   // console.log(i1)
   console.log(country[i1])
    i1 = i1 + 1
}

let i2 = country.length -1 

while(i2 >= 0){
    //console.log(i2)
    console.log(country[i2])
    i2 = i2 - 1
}




// for(let i = 0 ; i < country.length ; i++){
//     console.log(i)
//     console.log(country[i])
// }

// for(let i = 3 ; i >= 0 ; i-- ){
//    // console.log(i)
//    console.log(coutry[i])
// }