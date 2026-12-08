//functions with parameters
function multiply (a , b){

    return a * b;
}

let answer = multiply(5 , 10);
console.log(answer);
console.log(multiply(3 , 4));

//function with default parameters
function greet(name = "Guest") {
    console.log("Hello, " + name + "!");
}

greet("Nasir");  // Output: Hello, Nasir!
greet();  // Output: Hello, Guest!

//functios without parameters
function sayHello() {
    console.log("Hello, World!");
}

sayHello();  // Output: Hello, World!  
