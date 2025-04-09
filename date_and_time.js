let mydate = new Date() // gives you current date
// console.log(mydate);

// console.log(mydate.toString());
// console.log(mydate.toDateString())
// console.log(mydate.toISOString())
// console.log(mydate.toJSON())
// console.log(mydate.toLocaleDateString())
// console.log(mydate.toLocaleString())


                    //  Year  Month   Day
let newDate = new Date( 2005 , 0 , 9 );
// in js month always starts with 0
/*
0 => january
1 => february
2 => march
3 => april
.
.
.
11 => december
12 => january of next year
*/
// console.log(newDate.toDateString());


let timestamp = Date.now() // it will give the number of miliseconds since midnight 1 january 1970

console.log(timestamp); 

//to convert this milisecond time into second we divide it by 1000
// console.log(Math.floor(timestamp / 1000))


// let day = prompt("enter day");
// let month = prompt("enter the month");
// let year = prompt("enter year");

// console.log(`You Entered Day Is ${day} AND You Entered Month Is ${month} AND You Entered Year Is ${year}`)
