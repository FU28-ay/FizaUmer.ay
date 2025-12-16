// Exercise 1
function EmployeeInfo(name, salary) {
    console.log("welcome " + name + " your monthly salary " + salary);
}

console.log("Welcome to NodeJS Modules - Week 3");

var EmpName = "Fiza"
var EmpSalary = 5000

EmployeeInfo(EmpName, EmpSalary)

// Exercise 2
const EmpSkills = (skills) => {
    console.log ("Well Experienced in " + skills)
}
EmpSkills("Java")
EmpSkills("Python")
EmpSkills("Goloang")

// Exercise 3
const student = require("./studentinfo")
console.log("Student Name : " + student.getName())
console.log("Location : " + student.getLocation())
console.log("Date of Birth : " + student.dob)
console.log("Student Grade : " + student.getStudentgrade(90));
