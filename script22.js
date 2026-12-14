// practice 

let students = [

    {
        fn:"chinmay",
        ln:"deshpande",
        age:34,
        city:"mumbai",
        skills:["css","html","js","Generative AI"]

    },
    {
        fn:"sarika",
        ln:"pansare",
        age:38,
        city:"banglore",
        skills:["css","html","Generative AI","python"]

    },
    {
        fn:"ninad",
        ln:"dani",
        age:39,
        city:"nagpur",
        skills:["css","html","js","Generative AI","js"]
    },
    {
        fn:"mayuri",
        ln:"katwe",
        age:35,
        city:"mumbai",
        skills:["css","html","js","Generative AI","sql","pune"]
    }

]


// let ia = students.every(function(el){
//     return el.fn.includes("i")
// })
// console.log(ia)


// // average age of all students
// let q22 = students.reduce(function(acc,el){
//     return el.age + acc
// },0)
// console.log(q22/students.length)


// name of person with python skills and age above 36

// students.filter(function(el){
//     return el.skills.includes("python")  && el.age > 36
// }).forEach(function(el){
//     console.log(el.fn)
// })


// name of person and number of skills
// students.forEach(function(el){
//     console.log(el.fn +": "+ el.skills.length)
// })

// // student with city mumbai
// students.filter(function(el){
//     return el.city == "mumbai"
// }).forEach(function(el){
//     console.log(el.fn)
// })


// print name of people with js skill
// let q1 = students.filter(function(el){
//     return el.skills.includes('js')
// })

// console.log(q1)

// q1.forEach(function(el){
//     console.log(el.fn)
// })


// for(let i = 0 ; i < students.length ; i++ ){
//     if(students[i].skills.includes("js")){
//       console.log(students[i].fn + students[i].ln)  
//     }
// }



// students.forEach(function(el){
//     console.log(el.ln)
// })

// print firstname of all students 
// students.forEach(function(el,index,arr){
//     console.log(el.fn)
// })


// for(let i = 0 ; i < students.length ; i++){
//     //console.log(i)
//     //console.log(students[i])
//     console.log(students[i]['fn'])
// }

// map() , filter() , reduce() , forEach(), find(),findindex(),every(), some()