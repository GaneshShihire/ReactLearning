
// Day 2 - JavaScript Practice

// 1. Difference between var and let (Block Scope)

if (true) {
    var x = 10;
    let y = 20;
}

console.log("var value:", x);

// let y cannot be accessed outside the if block.
// console.log("let value:", y); // ReferenceError


// 2. Copying an object using const

const a = {
    name: "Ganesh",
    age: 25
};

const b = a;

b.name = "Rajput";

console.log("Object a:", a);
console.log("Object b:", b);

// Explanation:
// Objects are reference types in JavaScript.
// b = a copies the reference, not the actual object.
// Both a and b point to the same object in memory.
// Therefore, changing b.name also changes a.name.


// 3. typeof examples for JavaScript data types

console.log("String:", typeof "Hello");
console.log("Number:", typeof 100);
console.log("Boolean:", typeof true);
console.log("Undefined:", typeof undefined);
console.log("Null:", typeof null);
console.log("Object:", typeof { name: "Ganesh" });
console.log("Array:", typeof [1, 2, 3]);
console.log("BigInt:", typeof 123n);
console.log("Symbol:", typeof Symbol("id"));
console.log("Function:", typeof function() {});


// 4. Predict the output first, then run

console.log(
    1 + "2",
    "5" - 2,
    true + 1,
    null == undefined,
    null === undefined
);
