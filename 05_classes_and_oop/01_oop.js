
// object literrals
// const user={
//     usrname:"nikhil",
//     logincount:8,
//     signedin:true,
//     getuserdetails:function(){
//        // console.log("got user deatails from database");
//        console.log(`username:${this.usrname}`);     // here this keyword concept       
//     }
// }
// console.log(user.usrname);
// console.log(user.getuserdetails());


function User(username,logincount,isloggedin){
    this.username=username;
    this.logincount=logincount;
    this.isloggedin=isloggedin   
    return this
}
const userone= new User("nikhil",12,true)
const usertwo= new User("tamkhade",11,false)
console.log(userone);
console.log(usertwo);                   // here run user one without usertwo it override value of usertwo 
                                        //   we can avoid override using new keyword  

