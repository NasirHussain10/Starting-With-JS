//print numbers from 1 to 20 using for loop
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

//Multiplication table of 7 using while loop
let num = 7;
let i = 1;
while (i <= 10) {
    console.log(num + " x " + i + " = " + (num * i));
    i++;
}

// Sum of number from 1 to 100 using do while loop
let sum = 0;
let j = 1; 
do {
    sum += j;
    j++;
} while (j <= 100);
console.log("Sum of numbers from 1 to 100 is: " + sum);

//bonus challenge:

let numbers = [ 10 , 20 , 30 , 40 , 50];


for (let x of numbers) {
    console.log(x);
}

for (let y in numbers) {
    console.log(y);
}

let Sum = 0;
for (let x of numbers ) {
    Sum = Sum + x;
}
console.log("Sum of numbers in the array is: " +Sum);