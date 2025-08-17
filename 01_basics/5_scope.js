// this is scope in javascript   
// let a="nikhil"
// const n=2
// var c="nt"
// console.log(a,n,c)
// {}   this is scope 

// if (true) {
//     let a=10
//     const b=20
//     var c=30
//     console.log(a) // this is ok not showing error
//      }
// console.log(a)  // show error
// console.log(b)// show error
// console.log(c)// show output no error here  this resion var avoid in javascript
       
// function one(){                             //  this is parent function
//     const username="nikihl"
//        // console.log(username)
//         function two(){                            // this is child function
//             const website="youtube"
//                 console.log(username)     
//             }
//         //console.log(website)          // this is accsses is not possible   
//     two()
// }
// one()   
// in above child function accsses parent function property but parent function not accsses child proprty
 

// if (true){ 
//     const username="nikhil"
//     if(username== "nikhil"){
//         const website="youtube"
//         console.log(website +username)
//     } 
//console.log(website)    // show error 
//}
//console.log(username)  // show error
    
// topic name is arrow functions 
// 1>  this keyword  
// const user={ 
//         username:"nikhil",
//         price:2000,
//         wellcomemessage: function(){
//             console.log(`${this.username} wellcome to website`)
//             // console.log(this);                                              
//         }
// }
// user.wellcomemessage()
//console.log(this);  //output>  nikhil wellcome to website
 

// function chai(){ 
//      console.log(this)
// }
// chai()
    
// const chaii=function(){                             // this is a function
// }
      
// const chi=()=>{                             //  this is arrow function
// }
    
// const ch=(num1,num2)=>{
//         return num1+num2                // this is arrow function
// }
// console.log(ch(10,20))
    
// const chh=(num1,num2)=> num1+num2   //  apan as pan lihu shakto arrow function,without return keyword                                      // jevha {} astat tevha return keyword compalsory ahe
//     console.log(chh(5,20))
    
// const nikhil =(num3,num4)=>(num3+num4)  // this is another way

    
                   
    
    