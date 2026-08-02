// Primitive


// 7 Types : String, Number, Boolean, null, undefined, Synbol, Bigint

const score = 100;   // number
const scoreValue = 100.3 // number

const isLoggedIn = false // Boolean
const outsideTemp = null;

let userEmail;

const id = Symbol("123"); // Symbol
const anotherId = Symbol("123");

console.log(id === anotherId);

const bigNumber = 4545435345n; // Bigint
console.log(typeof(bigNumber));



//Reference Type(Non Primitive)

// Array, Objects, Functions

const heros = ["Shakitman", "Naagraj", "Doga"]; // Array

let myObj = {  /// Object
    name: "Hitesh",
    age: 22,
}

const myFunction = function(){  /// Function
    console.log("Hello World");
}