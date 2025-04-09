

let mysym = Symbol("key1");


const myobj = {
    name : "Yogesh",
    "full name" : "yogesh kumawat",
    age : 20,
    [mysym] : "keyone", // symbol work as key
    state : "Rajasthan",
    email : "yogsa@gmail.com",
    isLoggedIn : false,
}

// console.log(myobj[mysym]) // in output when we print myobj mysym. mysym generaly works like others (strings).
// WE HAVE TO WRITE MYSYM LIKE THIS = [mysym] in key position and PRINT IN THE SQUARE BRACKETS console.log(myobj[mysym]) 
// this work like symbol before it's key name the Symbol keyword written(printed)



// there are two ways of accesing object members
//1.With .operator

// console.log(myobj.email)
// console.log(myobj.name)


//2 SECOND METHOD WITH SQUARE NOTATION  - THIS IS MORE EFFICIENT WAY TO ACCESS OBJECT MEMBERS
// for printing full name we can't print full name with .operator
// we need to use squarebracket notaion

// console.log(myobj["full name"]);

// console.log(myobj["state"])

// console.log(myobj)

let obj1 = {1 : "a" , 2 : "b"}
let obj2 = {3 : "a" , 4 : "b"}
let obj3 = {5 : "a" , 6 : "b"}

// FOR COMBINING ALL OBJECTS WE'LL USE OBJECT.ASSIGN

let obj4 = Object.assign(obj1 , obj2  , obj3)
// console.log(obj4)

let obj5 = [ // THIS IS ARRAY OF OBJECT THIS IS IMPORTANT FOR PROJECTS
    {
        name : "yogesh",
        id : "123abc"
    }
    ,
    {
        email : "YK@gmail.com",
        age : 23,
    }
]
// console.log(obj5[1].email)
// console.log(obj5[0].id)


const newobject = {
    name : "Yogesh",
    age : 20,
    email: "YN@gmail.com",
}

// console.log(newobject)   

// console.log(Object.keys(newobject))
// console.log(Object.values(newobject))
// console.log(Object.entries(newobject))

// ----------------------------------DESTRUCTURE OF OBJECTS----------------------------------------------------

let dov = {
    name : "Yogesh",
    age  : 20,
    DOB  : "9 - 1 - 2005"
}

// const {name} = dov;

            // we can give key to a custom name like we gave it to n
const {name : n} = dov;
console.log(n) // print n it will print the name

