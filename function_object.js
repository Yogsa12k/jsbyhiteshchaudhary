
    // function AddtoCart(...num){     
    //     return num;
    // }

    // console.log(AddtoCart(199,499,200, "yogesh"))

    
    function AddtoCart( val1 , val2 , ...num){     
        return num;
    }
    // console.log(AddtoCart(199,499,200, "yogesh"))


    const o = {
        name: "yogesh",
        age: 20,
        gender: "M"
    }

    function ofobj(printt){
        console.log(`the name is ${printt.name} the age is ${printt.age} and the gender of yogesh is ${printt.gender}`)
    }


    // ofobj(o) // we can pass a created object
    // ofobj({ // and we also can write object in parameter
    //     name : "itteshwary",
    //     age : 19,
    //     gender : "F"
    // })

    
    let myarr = [100,200,300,400,500,900] //this is our array

    function printkardoarrayko(kardoyar){ // this is a function that print the element of array
    console.log(kardoyar[4]); // prints IK
    }

    // printkardoarrayko(myarr) //we can direct pass our array into arguments
    printkardoarrayko(["yk","nk","pk","kk" , "IK"]); // we can pass an array that is creating inside the parameters and pass it in function
    

    
    
    