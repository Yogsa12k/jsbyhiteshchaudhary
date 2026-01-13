const promiseOne = new Promise(function(one,two){ // to create a promise use Promise keyword it has call back function that has two parameters (resolve , reject)
    setTimeout(function(){                          // first parameter called resolve 
        one(); // for giving this promise to then we use method with name first parameter [ like in our case that name is one so we do one()  if our parameters is something like that( resolve , reject) then we were doing resolve()]
        console.log("hello world") // this one() can be after console or before console
    } , 1000);
})

promiseOne.then(function(){ // for using this promise we use .then method 
    console.log("Resolved");
})

//---------------------------------------------PASSING ARGUMENT TO RESOLVE()---------------------------------------------------
let p2 = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"Yogesh", age: 20}) // this object will go to .then's parameter
    } , 1000);
})
p2.then(function(user){ // it will take all the arguments of resolve()
    console.log(user.username);
})

//----------------------------------------------PASSING ARRAY-----------------------------------------------------
let p3 = new Promise(function (resolve,reject){
    resolve([1,2,3,4,5]);
})

p3.then(function(a){
    console.log(a[2])
})

// -------------------------------------------CHAINING---------------------------------------------------------
let p4 = new Promise(function(resolve, reject){
    resolve({username:"Yogesh" , age:20})
})

p4.then(function(user){ // this is called chaining where multiple .then have
    console.log(user) // this will simply prints object
    return user // where this object will return | this object return to it's next .then () function
}).then(function(anyname){ // is this parameter the value is it's past .then's parameter
    console.log(anyname.age); // it will actually prints the age of Yogesh
})

//--------------------------------------------------use of reject and finally------------------------------------- 
let p5 = new Promise(function (resolve, reject) {
    let res = false;
    if (res) {
      resolve({ username: "Yogesh", age: 20, height: "176CM" });
    } else {
      reject("something went wrong"); // if res is false then reject will give error
    }
  });
  
  p5.then(function (user) {
    return user;
  })
    .then(function (anyname) {
      console.log(anyname.username);
    })
    .catch(function (paraname) {
      // console.log('error aa gya hai'); // we display our own text
      console.log(paraname); // the text that written the parameter of reject() will be displayed
    })
    .finally(() => console.log("resolved or involved")); // this finally block will always print no matter resolved() will true or reject()
  
    // -----------------------------------------same thing with async await-------------------------------------------------------
    // we can use aysnc await or we can use .then() and .catch()
   let p6 = new Promise(function(resolve , reject){
        let error = false;
        if(!error){
          reject('Js Error Found');
        }
        else{
          resolve({username:"Yogesh" , age:21})
        }
   })

   async function funcname(){
      try{
        const variable = await p6;
        console.log(variable)
      }
      catch{
        console.log('error aa gya bhai');
      }
    }
funcname();