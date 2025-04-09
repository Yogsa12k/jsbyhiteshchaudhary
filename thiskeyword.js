const obj = {
    username : "Yogesh",
    age : 20,
    state : "Raj.",

    welcomemsg : function (){
        console.log(`hy ${this.username} good morning`)
        console.log(this)
    }
}

// obj.welcomemsg()
// obj.username = "shravan"
// obj.welcomemsg()



// ------------------------------------------------------------------------------------------------------------------------------
// function fun (){
//     console.log(this) // this in a function gives window object
// }
// fun()



// const val = () => {
// console.log(this)  // this in a arrow function gives empty object
// }
// val()
// ------------------------------------------------------------------------------------------------------------------------------



//---------------------------------------------EXPLICIT RETURN-----------------------------------------------------------------
const addTwo = (num1,num2) => { // in arrow function 
    return num1 + num2          // when we use curly braces then
}                                // we need to return value   


// console.log(addTwo(4,5))  // will print 9


//--------------------------------------------IMPLICIT RETURN-------------------------------------------------------------------
                          // It Will Automaticaly Return 
const MultiOfThree = (n1,n2,n3) => (n1*n2*n3) // BUT do not need to return when not using curly braces 

// console.log(MultiOfThree(2,2,4)) // Output will 16



const newfunc = () => ({username:"yk"}) // returning abject 
// console.log(newfunc())

const returntext = () => console.log(("the returned text"))
// returntext();

const array = [5,3,2,6,4];




// 