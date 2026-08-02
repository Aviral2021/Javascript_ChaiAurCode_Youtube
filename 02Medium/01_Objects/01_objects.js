// singleton
// obejct.create
// object lietrals

const mySym = Symbol("Key1");

const JsUser = {
    name: "Aviral",
    "full name": "aviral chanket",
    [mySym]: "myKey1",
    age: 18,
    location: "Jaipur",
    email: "Aviral@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"])
// console.log(JsUser[mySym]);

JsUser.email = "hitesh@chatgpt.com";
console.log(JsUser["email"]);
//Object.freeze(JsUser);
JsUser.email = "hitesh@microsoft.com";

JsUser.greeting = function(){
    console.log("hello Js user");
}

JsUser.greeting2 = function(){
    console.log(`hello Js user, ${this.name}`);
}
console.log(JsUser.greeting());
console.log(JsUser.greeting2());



 