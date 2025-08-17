// singleton
// object literals
//Object.create// this is  is constructor methos


// const nihil=Symbol("tamkhade")  // this is symbol  this is not object 
// const Jsuser={     // this is object
// name:"nikhil",
// [nihil]:"mytamkhade", // this is access symbol into object
// "full name":"nikhil shahaji tamkhade" ,         // this is assign value inton object
// age:23,
// location:"pune",
// email:"tamkhade2001@gmail.com",
// islog:false,
// lastlogindays:["monday","saturday"]
// }
// console.log(Jsuser.email)  // this way to access object
// console.log(Jsuser["email"])  // this is  standerd way to access object
// console.log(Jsuser["full name"])  // this is best example of who we can access object
// console.log(Jsuser["age"])
// console.log(Jsuser[nihil])
// Jsuser.email="nikhil@gmail.com"
// console.log(Jsuser["email"])  // this is change email
// Object.freeze(Jsuser) // this method use then we can not change object 
//console.log(Jsuser)
// objects fucntion here add function  and use  greeting keyword use 
// Jsuser.greeting=function(){
//    console.log("hello js user")
// }
// Jsuser.greetingtwo=function(){
// console.log(`hello js user,${this.name} ,${this.location}`)
// }
// console.log(Jsuser.greeting())
// console.log(Jsuser.greetingtwo())


// const tinderuser=new Object()  // this is singleton object just declere here

// const tinderuser={} //  this is object // this is non singleton object
// tinderuser.id="nikhil123"
// tinderuser.name="tamkhade"
// tinderuser.islogin=false
// console.log(Object.keys(tinderuser)); // output=[ 'id', 'name', 'islogin' ]
// console.log(Object.values(tinderuser)) // output= [ 'nikhil123', 'tamkhade', false ]
// console.log(tinderuser) // output={ id: 'nikhil123', name: 'tamkhade', islogin: false }


// const regularuser={
//     email:"nikgihl@13.com",
//     fulname :{
//         firstname:"nikhil",
//         lastname:"tamkhade"
//     }
// }
// console.log(regularuser.fulname)  // outout={ firstname: 'nikhil', lastname: 'tamkhade' }
//console.log(regularuser)
        // output of above regularuser >> email: 'nikgihl@13.com',
        // fulname: { firstname: 'nikhil', lastname: 'tamkhade' }


// object combiene karene 
// const obj1={1:"a",2:"b"}
// const obj2={3:"a",4:"b"}
// const obj3={obj1,obj2}
// console.log(obj3)  >{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }
// const obj4=Object.assign{{},obj1,obj2}


// const course={
//     coursename:"js in hindi",
//     price:1999,
//     courseteacher:"nikhil",
// }
// const{courseteacher}=course  //  this is way to hold courseteacher value then print only courseteacher name
// console.log(courseteacher)  
// console.log(course.courseteacher)
// console.log(course.price)



// {
//                         // this is jesan
// }


