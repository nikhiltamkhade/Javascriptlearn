if (true){
    console.log("nikhil");
}

if(3!=3){                                     // !=  this is  not equal
    console.log("nikhil")
}

const temp=56
if(temp<50){
    console.log("temp is lss than 50");
}
else{
console.log("temp is greater than 50");
}

const bal=100
if(bal>50) 
console.log("test")


// this is if ,else ,else if
let n=10
if(n<9){
    console.log("n is big")
}
else if(n<100){
console.log("less than 100")
}
else if(n=500){
        console.log("n is equal to 5000")
}


// in javascript && operator is same as java
// same || as java


// switch  statment is javascript
const month=1
switch(month){
    case 1:
        console.log("january")
        break
    case 2:
        console.log("feb")
        break
    case 3:
        console.log("march")
        break
    case 4:
        console.log("april")
        break
    default:
        console.log("invalid")
}


// nullish colescing  operator
let val1
val1=2 ?? 4
val1= null??20
//console.log(val1) // output> 2
console.log(val1) // output> 2


// ternary operator
// condition ? true:false
const iceprice=100
iceprice<=90 ? console.log("less than 90"):console.log("more than 90")// output is more than 90


// integer for loop example 
for(let i=0;i<=10;i++){
    console.log(i)
}

// string for loop example
let nt="nikhil shahaji tamkhade"
for(let i=0;i<=nt.length;i++){
    console.log(nt[i])
}


// this is while  loop example 
// let nm=1
// while(nm<=10){
//     console.log(nm)
//         nm++
// }


// let nb="nikhilpatil"
// let i=0
// while( i<=nb.length){
//     console.log(nb[i])
//     i++
// }

let array=["nikhil","shahaji","tamkhade","akshay","patil"]
let k=0
while(k<array.length){
    console.log(` this is names of  family ${array[k]}`)
    k++
}


// do while loop example
let score=1
do{
    console.log(`score is ${score}`)
    score++
}
while(score<=10)


let a="komal"
let s=0
do{
    console.log(a[s])
    s++
}
while(s<=a.length)


// for of loop
const arr=[1,2,3,4,5]
for (const num of arr) {
    console.log(num)   
}


const greeting="hello world"
for(const gr of greeting){
    console.log(`${gr}`)
}


// Maps
// Map is a object 
const map=new Map()
map.set('in ',"india")
map.set('us ',"america")
map.set('fi ',"france")
console.log(map)
for (const key of map) {
    console.log(key)
}


// const myobj={
//     'games':'ms',
//     'games1':'sipderman'
// }
// for (const i of myobj) {
//     console.log(i)//   show error objec is not eterable   but Map is iterable
// }


const myobject={
    js:"javascript",
    cpp:"c++",
    rb:"ruby",
    swift:"swift by apple"
}
for(const key in myobject){//
    console.log(key)
}
// output>  js
// cpp
// rb
// swift
for(const key in myobject){
    console.log(myobject[key])
}
// output
// javascript
// c++
// ruby
// swift by apple


for(const key in myobject){
    console.log(`${key}  shortcut is ${myobject[key]}`)
}
// output >
// swift by apple
// js  shortcut is javascript
// cpp  shortcut is c++
// rb  shortcut is ruby
// swift  shortcut is swift by apple


const coding=["java","c","python","javascript","c#"]
coding.forEach( function (val){       //   here use function 
console.log(val)
})
//  output> 
// java
// c
// python
// javascript
// c#