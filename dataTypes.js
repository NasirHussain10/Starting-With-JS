//Primitive Data Types in JavaScript
//String
let name = "Nasir";

//Number
let age = 22;

//Boolean
let isStudent = true;

//undefined
let semester;   

//null
let university = null; 

//BigInt
let bigNumber = 1234567890123456789012345678901234567890n;

//symbol
let uniqueId = Symbol("id");
let uniqueId2 = Symbol("id");  // This will create a new unique symbol even though the description is the same

//Non-Primitive Data Types in JavaScript
//Object
let student = {
    name: "Nasir",
    age: 22,
    isStudent: true
};

//Array
let courses = ["Math", "Physics", "Chemistry"];

//checking the data types
console.log(typeof name); 
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof semester);
console.log(typeof university);
console.log(typeof bigNumber);
console.log(typeof uniqueId);
console.log(typeof uniqueId2);
console.log(typeof student);
console.log(typeof courses);

//checking array 
console.log(Array.isArray(courses));  // This will return true because courses is an array