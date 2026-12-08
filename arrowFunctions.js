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
