const user1={
    name:"user1",
    email:"user@gmail.com",
    address:"mathura",
    ottsubs:{
        netflix:'basic',
        amazonprime:'Premium',
    },
    show: function showdetails(){
        console.log(`user:${this.name} has netflix subs of ${this.ottsubs.netflix} varient `)
    }

}

console.log(user1.show())
console.log(user1.email)
console.log(user1["email"])
console.log(user1.ottsubs.netflix)


//console.log(Object.keys(user1)) //show properties

//Object.values(user1)
//copy obj2 in obj1
const obj1={a:1,b:2}
const obj2={c:3,d:4}

//const obj3= Object.assign(obj1,obj2)

//obj1.b="ankita"

//console.log("obj1",obj1)
//console.log("obj3",obj3)

const obj3={...obj1,...obj2}//spread operator -- creates a copy and do not modify original
obj1.b = "xyz"
console.log("obj1",obj1)
console.log("obj3",obj3)

//destructuring of object

const {user,email,address}= user1

const userData= {
    
    
}

