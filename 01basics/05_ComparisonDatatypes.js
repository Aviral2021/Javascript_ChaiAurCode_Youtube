console.log(2 > 1);



console.log("2" > 1);
console.log("02" > 1);

console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);
 // The reason is that an Equality check == and comparison
// >< >= <= work Differently

// Comparison convert null to a number, treating it as 0
// Thats why (3) null >= 0 is true (1) null > 0 false

console.log(undefined == 0);
console.log(undefined >= 0);
console.log(undefined <= 0);

