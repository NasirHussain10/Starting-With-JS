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

const arrayAverage = (marks) => {
    let total = 0;
    for (let mark of marks) {
        total += mark;
    }
    console.log(total);
    return total / marks.length;
}

let marks = [85, 78, 90, 65, 82];
console.log(arrayAverage(marks));  // Output: 80

const display = (num) => {
    const square = (num) => num * num;
    console.log(`The square of ${num} is ${square(num)}`);
}
display(5);  // Output: The square of 5 is 25

const calculateGrade = (markss) => {
    let grades = [];

    for (let mark of markss) {

        if (mark < 0 || mark > 100) {
            grades.push("Invalid marks");
        }
        else if (mark >= 90) {
            grades.push("A+");
        }
        else if (mark >= 80) {
            grades.push("A");
        }
        else if (mark >= 70) {
            grades.push("B");
        }
        else if (mark >= 60) {
            grades.push("C");
        }
        else {
            grades.push("Fail");
        }
    }

    return grades;
};

let markss = [95, 82, 76, 65, 58, 45, -5, 105];

console.log(calculateGrade(markss));  // Output: ["A+", "A", "B", "C", "Fail", "Fail", "Invalid marks", "Invalid marks"]