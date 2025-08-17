class User{
    constructor(username){
        this.username=username;
    }
    logMe(){
        console.log(`username is ${this.username}`);
        
    }
}

class Teacher extends User
{
    constructor(username,email,pasword){
        super(username)
        this.email=email;
        this.pasword=pasword;
    }
    addcourse(){
        console.log(`a new course was added by ${ this.username}`);
        
    }
}

const chai= new Teacher("chaiwithnikhil","chai@gmail.com","1234546")
chai.addcourse()
console.log(chai.addcourse());
chai.logMe()

const mashalachai=new User("masalachai")
mashalachai.logMe()

console.log(chai===mashalachai);

