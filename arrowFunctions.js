//arrow function
const add = (a, b) => a + b; /// if there is only one statement in the function body, you can omit the curly braces and the return keyword. This type is called an implicit arrow function.
 
console.log(add(5, 10));  // Output: 15

//arrow function with multiple statements
const subtract = (a, b) => {
    const result = a - b;
    return result;
};
console.log(subtract(10, 5));  // Output: 5

//arrow function with default parameters
const greet = (name = "Guest") => {
    console.log("Hello, " + name + "!");
};

greet("Nasir");  // Output: Hello, Nasir!
greet();  // Output: Hello, Guest!

// arrow function without parameters
const sayHello = () => console.log("Hello, World!");
sayHello();  // Output: Hello, World!

//one parameter arrow function
const square = x => x * x;  
console.log(square(5));  // Output: 25

const age = (x) => {
    if (x >= 18) {
        return "adult";
    }
    return "minor";
}

const percentage = (ObtainMarks, TotalMarks) => (ObtainMarks / TotalMarks) * 100;
console.log(percentage(45, 50));  // Output: 90

const great = () => "Hello Nasir";

console.log(great);
console.log(great());

const introduuce = (name , age ) => console.log(`Hello, my name is ${name} and I am ${age} years old.`);
introduuce("Nasir", 22); // Output: Hello, my name is Nasir and I am 22 years old.

const cube = (x) => x * x * x;
console.log(cube(3));  // Output: 27s

const average = (num1, num2) => (num1 + num2) / 2;