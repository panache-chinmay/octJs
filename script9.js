// for loop

// for(intialization,conditionCheck , increment){
//     // statements
// }



// while loop 
// intialization

// while(condition){
    // statement
    // increment/decrement
//}

// program 1
// print 1 to 3

let i1 = 1
while(i1 <= 3){
    console.log(i1) //1 //2 // 3
    i1 = i1 + 1 // 2 // 3 // 4
}

// program 2
// print hello 3 times 
let i2 = 1
while(i2 <= 3){
    console.log("hello") // "hello" // "hello" // "hello"
    i2 ++; // 2 // 3 // 4
}

// program 3

//print 1 to 5
let i3 = 1
while(i3  <= 5){
    console.log(i3)
    i3 = i3 + 1
}

// program 4

let i4 = 1
while(i4 <= 10){
    console.log(i4)
    i4 = i4 + 1
    // i4 ++
    // i4 += 1
}
// program 5
// table of 2
let i5= 1
while(i5 <= 10){
    console.log(i5 * 2)
    i5 = i5 + 1
}

// program 6
let i6 = 2
while(i6 <= 20){
    console.log(i6) //2 // 4 // 6 ------------ 20
    i6 = i6 + 2 // 4 // 6 // 8 -------------------> 22
}

let i7 = 5
while(i7 <= 50){
    console.log(i7)
    i7 = i7 + 5
}

// program 7
// print 5 to 1
let i8 = 5
while(i8 >= 1){
    console.log(i8) // 5 // 4 // 3 // 2 // 1
    i8 -- // 4 // 3 // 2 //1 // 0
}

// Program 8
// print 10 to 1
let i9 = 10
while(i9  >= 1){
    console.log(i9)
    i9 --
}

// print table of 5 in reverse 
let i10 = 50
while(i10 >= 5){
    console.log(i10) // 50 // 45 ------------------------5
    i10 = i10 - 5 // 45 // 40 ------------------------------0
}

// break 

let i11 = 1

while(i11 <= 5){
    console.log(i11)  // 1 // 2 // 3
    if(i11 == 3){
        break
    }
    i11 = i11 + 1 //2 //3
}

i11 = 1
while(i11 <= 5){
    if(i11 == 3){
        break
    }
    console.log(i11)  // 1//2
    i11 = i11 + 1  //2 //3
}

let i12 = 5

// while(i12 >= 1){
//     console.log(i12) // 5 // 4 // 3
//     if(i12 == 3){
//         break
//     }
//     i12 = i12 - 1 // 4 // 3
// }

i12 = 5
while(i12 >= 1){
    if(i12 == 3){
        break
    }
    console.log(i12) //5 // 4
    i12 = i12 - 1  // 4 //3
}

// continue with while loop

let a = 1
while(a <= 5){
    if(a == 3){
        a = a + 1 //4 
        continue
    }
    console.log(a)//1 //2 // 4 // 5
    a = a + 1 //2 // 3 // 5 //6
}