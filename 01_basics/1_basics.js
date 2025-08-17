//  use of let,const,var-----------------
// const accountId=1524582   // const use because assign value don't change
// let accountemail="nikhil@gmail.com";   // in javascript mostly use let keyword
// var accountPassword="12345"  // not use var in javascript becasue scope problem
// console.log(accountId)
// console.table([accountId,accountemail,accountPassword]) // this is table format printing


// datatypes in javascript -------------------
// 1 number
// 2 bigint
// 3 string
// 4 boolean
// 5 null


//conversion of datatypes-----------------
let score="33"           // > string 
console.log(typeof score)

// let val=Number(score)  // this is conversion string to number
// console.log(val)
// "33"=> 33

// let s=23
// let stringnumber=String(s)  // this is conversion of number to string 
// console.log(stringnumber)


// operations---------------------
// let value=3
// let negativevalue=-value
// console.log(negativevalue)
// output
// -3
// console.log("1"+2+2)
// output==122

// console.log(1+2+"2")
// output=32

// comparison-------------
// console.log(1<=3)  // we can check 1= >=,==,!=.<=
// output=false

// this is other topic---------------
// const balance=new Number(100)
// console.log(balance)// [number:100]
// console.log(balance.toFixed(1)) //  100.0


// datatype summery-----------------
// 7 datatypes string,number,boolean,null,undefined,symbol,bigint
//eg
// const score=15522
// const islogin=false
// const nt="nikhil"

// non primitive datatypes
// array,objects,functions


// Number and maths ------------------------
// const n=123
// console.log(n)
// console.log(n.toFixed(1))

// const num=12.2126
// console.log(num.toPrecision(3)) // 12.2

// const hundred=1000000
// console.log(hundred.toLocaleString())  // 10,00,000

// console.log(Math.random()) //0.19754587575614324

// let mydate=new Date()
// console.log(mydate)// 2024-02-16T07:08:39.005Z
// console.log(mydate.toString())  //Fri Feb 16 2024 12:39:35 GMT+0530 (India Standard Time)


// string -----------------------------
// const namee="nikhil"
// const repc=50
// console.log(namee+repc+"value")   // this is not standard way in javascript to print 
// console.log(` hello my name is ${namee} and my repo is ${repc}`) // this is best way to print in javascript

// const gamename=new String("nikhil")
// console.log(gamename[0]) // > output =n
// console.log(gamename.length)
// console.log(gamename.toUpperCase())
// const newstring=gamename.substring(0,3)
// console.log(newstring)
// console.log(gamename.substring(0,2))
// const newstringg="tamkhade" 
// console.log(newstringg.trim())// use of trim is remove space 
// console.log(newstringg)







