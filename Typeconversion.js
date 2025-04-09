let score = 86;

// console.log(typeof(score));
let res = String(score);
// console.log(typeof(res));
// console.log(res)

// WE CONVERTED NUMBER DATA TYPE TO STRING TYPE 

let secondScore = "90";
// console.log(typeof(secondScore));
let convert = Number(secondScore);
// console.log(typeof(convert));
// console.log(convert);

//WE CONVERTED STRING TYPE TO NUMBER TYPE


let str = "53f";
let con = Number(str);
// console.log(typeof(con));
// console.log(con) // this will prints NaN bcs (53f) is not a number it is string



let n = null;
// console.log(typeof(n)); // type of null is NULL 
let c = String(n); // converted null into number
// console.log(typeof(c)); 
// console.log(c) // prints 0 in number



let u = undefined;
// console.log(typeof(u));
let z = String(u);
// console.log(z);




let bo = true;
// console.log(typeof(bo)); // typeof boolean is boolean
let d = Number(bo); // converted into number
// console.log(d); // in number TRUE Is 1 | if there was FALSE instead of TRUE then it prints 0 (false = 0)
/* 
 1 => true; 0 => false;
 "" => false;
 "not empty string" => true;

*/






let boo = 1; // this is the type of number
let booo = Boolean(boo); // converted number into boolean type
// console.log(booo); // prints true bcs 1 id for true and 0 is for false





/* 

"33" => 33
55 => "55"
"44ab" => NaN
null => 0 (in number) 
null => null(in string)
undefined => NaN(in number) | undefined(in string)
1 => true; 0 => false
"" => false
"yogesh" => true
*/




