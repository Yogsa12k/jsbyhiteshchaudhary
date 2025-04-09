let arr1 = ["Yogesh" , "Kumawat"];
let arr2 = ["Shravan" , "Mali"];
let arr3 = ["Sevlon" , "Bhoi"]
let arr4 = ["Dogesh" , "bhau"]

// adding one array into another array

// THERE ARE TWO OPTIONS WE HAVE TO MERGE TWO ARRAYS
// 1. .concat 

// let newarray = arr1.concat(arr2).concat(arr3);
// console.log(newarray);
// console.log(newarray[1])



// -------------------------------------------------------------------

//2 spread operator

const newarr = [...arr1 , ...arr2 , ...arr3 ,...arr4];
// console.log(newarr);
// console.log(newarr[2])



let ar = [1 , 2 , 4 , [ 3 , 5 , 3 ] , 6 , 7 , [ 2 , 4 ] ];
// console.log(ar);
let narr = ar.flat(Infinity) // it will convert ar into a flat array (normal array)
// console.log(narr)

let a = Array.from("111"); // we can convert string/number into array with Array.from method
// console.log(a)

let m = Array.from("Yogesh"); // created string into array
// console.log(m);


let score1 = 100
let score2 = 200
let score3 = 300

let res = Array.of(score1,score2,score3); // for making array of variables we do Array.of(var1name,var2name)
console.log(res);




