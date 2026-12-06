class Person{
     constructor(name,age){
        this.name = name;
        this.age = age;
     }
     showInfo(){
        console.log(this.name)
     }
}

class User extends person{
    constructor(name,age){
        super(name,age)
    }
}

const user1 = new User("ankita",21);

user1.showInfo()
