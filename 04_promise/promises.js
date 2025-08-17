const promisone=new Promise(function(resolve,reject){
    // do an async tast
    // db calls, cryptogrphy,network

    setTimeout(function(){
        console.log('async task is complete');
    },1000)
})
promisone.then(function(){
    console.log("promise consumed");   
})


new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("async tast two");
        resolve()   
    },1000)
})
.then(function(){
    console.log("async 2 resolve")
})


const promisethree=new Promise (function(resolve,reject){
    setTimeout(function(){
        resolve({username:"chai",email:"cahi@example.com"})
    },1000)
})
promisethree.then(function(user){
console.log(user);
})



const promisefour=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=false
        if(!error){
            resolve({username:"nikhil",password:"123"})
        }
        else{
            reject('error: something went wrong')
        }
    },1000)
})
promisefour.then(function(user){
    console.log(user);
})
// .then(function(username){
//     console.log(username);
    
// })
// .catch(function(error){
//     console.log(error);
    
// })
.finally(()=>console.log("the promise is either resolve or reject"))



// here use async and await use and try catch use
const promisefive=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=true
        if(!error){
            resolve({username:"javascript",password:"123"})
        }
        else{
            reject('error:js went wrong')
        }
    },1000)
})
async function consumepromisefive() {
    try {
        const response= await promisefive
        console.log(response);     
    } catch (error) {
        console.log(error);  
    }
}
consumepromisefive()