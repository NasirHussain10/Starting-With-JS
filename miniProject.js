let studentName = "Nasir";
let marks = [85 , 78 , 90 , 65 , 82];

let totalMarks = 0;
for (let x of marks){
    totalMarks += x;
}
console.log(totalMarks);

let percentage = (totalMarks / (marks.length * 100)) * 100;
console.log("Percentage of " + studentName + " is: " + percentage + "%");

if (percentage >= 80 && percentage <= 100) {
    console.log("Grade: A");
}else if (percentage >= 70 && percentage < 80) {
    console.log("Grade: B");
}else if (percentage >= 60 && percentage < 70) {
    console.log("Grade: C");
}else if (percentage >= 50 && percentage < 60) {
    console.log("Grade: D");
}else if (percentage < 0 || percentage > 100) {
    console.log("invalid percentage");
}else {
    console.log("Grade: F");
}

let status;

if (percentage < 0 || percentage > 100) {
    status = "Invalid";
} else {
    status = percentage >= 50 ? "Pass" : "Fail";
}

console.log("Student: "+studentName);
console.log("Total Marks: "+totalMarks);
console.log("Percentage: "+percentage+"%");
console.log("Status: "+status);

let maxMarks = 0;
let minMarks = marks[0];
for (let i = 0; i < marks.length; i++) {
    if (marks[i] > maxMarks) {
        maxMarks = marks[i];
    }
    if (marks[i] < minMarks) {
        minMarks = marks[i];
    }
}
console.log("Maximum Marks: "+maxMarks);
console.log("Minimum Marks: "+minMarks);