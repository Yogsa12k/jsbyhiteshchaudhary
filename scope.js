let a= 5;
var b = "yof"
var c = 3

if(true){
    b = 19;
    let neww = "generic text";
}

neww = "changed text";
// console.log(neww)


function one (){
    let user = "yogesh";
    function two(){
        let user2 = "shravan"
        console.log(user)
    }
    two()

    console.log(user2) // this user2 will not print  scope of user2 is in function two we can print it in function two only
    // this will give error user2 is not defined
}

one()





