let a = "this is a";
let b = a;
b = "now this is new b"
// console.log(b);


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// Primitive data type use (stack) to store || Non-primitive datatype use heap

//1.in stack a copy of data gave in our example a = "this is a" in b we put the copy of a , changes in b cannot affect the value of a
//2. in heap the reference of variable gave first object's reference given to Two and changes in Two affect the value of first object


let One = {
    name : "Yogsa",
    id : 1,
}

let Two = One;


Two.name = "Shravan";
console.log(Two.name)
console.log(One.name)

