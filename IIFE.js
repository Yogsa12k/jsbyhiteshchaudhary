// THINGS TO REMEMBER IN IFFE
//1.WHEN WE WRITE TWO IFFE ALWAYS SEPARATE THEN WITH A SEMICOLON;
//2 IIFE WITH NORMAL FUNCTION IS CALLED NAMED IFFE

    


( function printhello(){
    // THIS is NAMED IIFE because it has function name
    console.log('Hello');
 }) ();

 // WHEN WE WRITE TWO OR MORE IMMEDIATE INVOKED FUNCTION EXPRESION WE NEED TO SEPARATE THEM BY SEMICOLON

 ( () => {
    // THIS is UNNAMED IIFE
    console.log('World');
 }) ()

 




