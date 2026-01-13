const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];


  const newfil = books.filter( (bk) =>
     bk.genre == "Science"
     )
//   console.log(newfil)

let arr = [1,2,3,4,5,6,7,8,9,10]



let newar = arr.map( (val) => {
    return val + 10;
})
// console.log(newar);


// ths is call chaining
const result = arr.map((num) => num * 2)
                  .map((num) => num + 1)
                  .filter( (num) => (num >= 12))

// console.log(result)

let fact = [1,2,3,4,5]
function mul(n2,n3){
    return n2*n3
}
let nfact = fact.reduce( (a,b) => mul(a,b));
// console.log(nfact)



let a = [1,2,3,4];
let sum = 0;
let res1 = a.reduce( (accumulator,val) => accumulator + val , sum ) // in arrow function
  let res = a.reduce( (a,b) => a+b, 0); // both lines this and it's above line will give o/p = 10
  // here b = elements of array and a is a empty variable that has value that 0




// this will give factorial of 4 that is 120. bcs our array is [1,2,3,4]
let res2 = a.reduce ( function (acc,val) {
        return acc * val 
} ,1);





console.log(res);

