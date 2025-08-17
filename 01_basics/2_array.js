// const myarr=[0,1,2,3,4,5]
// console.log(myarr[4]) // output= 4
// myarr.push(10)  // add new value into array
// console.log(myarr)  // output [
//                     // 0, 1,  2, 3, 
//                     // 4, 5, 10
//                     // ]
// myarr.pop()  // last array delete
// myarr.push() add value into array
//  console.log(myarr)


// const myhero=["nikhil","tamkhade"]
// console.log(myhero[1])    // output= tamkhade


// const myarr2=new Array(1,2,3,4)  //  this is another way to declare array


const an=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const ran=an.flat(Infinity)
console.log(ran)


// console.log(Array.from("nikhil")) //[ 'n', 'i', 'k', 'h', 'i', 'l' ]


// let score1=100;
// let score2=200
// let score3=300
// console.log(Array.of(score1,score2,score3)) //[ 100, 200, 300 ]

// Advance array
const mumbai_hero=["nikhil","akshay","aniket"]
const pune_hero=["tamkhade","patil","bhosale"]
mumbai_hero.push(pune_hero)
console.log(mumbai_hero); // output=[ 'nikhil', 'akshay', 'aniket', [ 'tamkhade', 'patil', 'bhosale' ] ]
