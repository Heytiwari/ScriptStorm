
// STUDENT MANAGEMENT SYSTEM

// Initial Student Data
let students = [
    {
        id: 101,
        name: "Rahul",
        age: 20,
        course: "JavaScript",
        marks: 78,

        displayDetails: function () {
            console.log("Student ID:", this.id);
            console.log("Student Name:", this.name);
            console.log("Age:", this.age);
            console.log("Course:", this.course);
            console.log("Marks:", this.marks);
        }
    },
    {
        id: 102,
        name: "Priya",
        age: 19,
        course: "Web Development",
        marks: 85,

        displayDetails: function () {
            console.log("Student ID:", this.id);
            console.log("Student Name:", this.name);
            console.log("Age:", this.age);
            console.log("Course:", this.course);
            console.log("Marks:", this.marks);
        }
    },
    {
        id: 103,
        name: "Amit",
        age: 21,
        course: "JavaScript",
        marks: 62,

        displayDetails: function () {
            console.log("Student ID:", this.id);
            console.log("Student Name:", this.name);
            console.log("Age:", this.age);
            console.log("Course:", this.course);
            console.log("Marks:", this.marks);
        }
    }
];


// 1. ADD STUDENT

function addStudent(id, name, age, course, marks) {

    // Check Duplicate ID
    for (let student of students) {

        if (student.id === id) {
            console.log("Student ID already exists!");
            return;
        }
    }

    let newStudent = {
        id: id,
        name: name,
        age: age,
        course: course,
        marks: marks,

        displayDetails: function () {
            console.log("Student ID:", this.id);
            console.log("Student Name:", this.name);
            console.log("Age:", this.age);
            console.log("Course:", this.course);
            console.log("Marks:", this.marks);
        }
    };

    students.push(newStudent);

    console.log("Student Added Successfully!");
}

// 2. UPDATE STUDENT

function updateStudent(id, name, course, marks) {

    for (let student of students) {

        if (student.id === id) {

            student.name = name;
            student.course = course;
            student.marks = marks;

            console.log("Student Updated Successfully!");
            return;
        }
    }

    console.log("Student Not Found!");
}


// 3. DELETE STUDENT

function deleteStudent(id) {

    for (let i = 0; i < students.length; i++) {

        if (students[i].id === id) {

            students.splice(i, 1);

            console.log("Student Deleted Successfully!");
            return;
        }
    }

    console.log("Student Not Found!");
}


// 4. DISPLAY ALL STUDENTS
// Using for...of Loop

function displayStudents() {

    console.log("\n===== ALL STUDENTS =====");

    for (let student of students) {

        console.log("----------------------");

        console.log("ID:", student.id);
        console.log("Name:", student.name);
        console.log("Age:", student.age);
        console.log("Course:", student.course);
        console.log("Marks:", student.marks);

    }
}

// 5. DISPLAY OBJECT DETAILS
// Using for...in Loop

function displayObjectDetails(id) {

    console.log("\n===== STUDENT OBJECT DETAILS =====");

    for (let student of students) {

        if (student.id === id) {

            for (let key in student) {

                console.log(key + " : " + student[key]);

            }

            return;
        }
    }

    console.log("Student Not Found!");
}

// 6. RESULT CALCULATION

function calculateResult() {

    console.log("\n===== STUDENT RESULTS =====");

    for (let student of students) {

        if (student.marks >= 35) {

            console.log(student.name + " : Pass");

        } else {

            console.log(student.name + " : Fail");

        }
    }
}


// 7. FIND TOPPER

function findTopper() {

    if (students.length === 0) {
        console.log("No Students Available!");
        return;
    }

    let topper = students[0];

    for (let student of students) {

        if (student.marks > topper.marks) {

            topper = student;

        }
    }

    console.log("\n===== CLASS TOPPER =====");

    console.log("Name:", topper.name);
    console.log("ID:", topper.id);
    console.log("Course:", topper.course);
    console.log("Marks:", topper.marks);
}

// 8. THIS KEYWORD
// Calling Method Inside Student Object

function showStudentDetails(id) {

    for (let student of students) {

        if (student.id === id) {

            student.displayDetails();

            return;
        }
    }

    console.log("Student Not Found!");
}


// MAIN PROGRAM

console.log("===== STUDENT MANAGEMENT SYSTEM =====");

// Display All Students
displayStudents();

// Add New Student
addStudent(104, "Rohan", 20, "HTML & CSS", 90);

// Update Student
updateStudent(101, "Rahul Kumar", "JavaScript", 88);

// Delete Student
deleteStudent(103);

// Display Updated Students
displayStudents();

// Display Particular Student Object
displayObjectDetails(102);

// Calculate Pass / Fail
calculateResult();

// Find Topper
findTopper();

// Show Details Using this Keyword
showStudentDetails(101);
