// for loop 

// for(intialization; condition, increment/decrement){
//     // statement
// }




// program 1 

// for(let i = 1 ; i <= 3 ; i++){ // 2 // 3 // 4
//     console.log(i) // 1 // 2 // 3
// }

// // program 2 
// // print hello 3 times 

// for(let i = 1 ; i <= 3 ;i++){ // 2 // 3 // 4
//     console.log("hello") // hello // hello // hello
// }

// // program 3
// // print 1 to 5
// for(let i = 1 ; i <= 5 ; i++){ //2 // 3 // 4 // 5 // 6
//     console.log(i) //1 //2 // 3 // 4 // 5
// }

// // print table of 2
// // 2,4,6,8,10,12,14,16,18,20

// for(let i = 1 ; i <= 10 ; i++){
//     console.log(i * 2) 
// }

// for(let i = 2 ; i <= 20 ; i = i + 2){ //4 // 6 // 8 // 22
//     console.log(i) // 2 // 4 // 6 ------- 20
// }

// // program 4
// // print 5 to 1 in reverse 
// for(let i = 5 ; i >= 1 ; i--){ // 4 // 3 // 2 // 1 // 0
//     console.log(i) // 5 // 4 // 3 //2 // 1 // 0
// }

// // program 5
// // print table of 3 in revverse 
// for(let i = 30 ; i >= 3 ; i = i-3){ // 27 // 24 // 21 -------0
//     console.log(i) // 30 , 27 // 24 ---------- 3
// }

// // program 6
// // print table 10 to 1 in reverse

// for(let i = 10 ; i >= 1 ; i--){
//     console.log(i)
// }
// for(let i = 50 ; i >= 5 ;i = i- 5){
//     console.log(i)
// }

// break statement with for loop

for(let i = 1 ; i <= 5 ; i++){ //2 // 3
    console.log(i) //1 // 2 // 3
    if(i == 3){
        break
    }
}

for(let i = 1 ; i <= 5 ; i++){  //2 // 3
    if(i == 3){
        break
    }
    console.log(i) //1 //2
}


for(let i = 10 ; i >= 5 ; i--){
    console.log(i)
    if(i == 7){
        break
    }
}

for(let i = 10 ; i >= 5 ; i--){ 
    if(i == 7){
        break
    }
    console.log(i)
}

// continue with for loop 

for(let i = 1 ; i <= 5 ; i++){ //2 // 3 // 4 //5 // 6
    if(i == 3){
        continue
    }
    console.log(i) // 1 //2 // 4 // 5
    
}






// while loop




