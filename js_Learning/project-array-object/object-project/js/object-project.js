// STUDENT MANAGEMENT SYSTEM

// Initial Student Data

let students = [
    {
        id: 101,
        name: "Ranjan",
        age: 20,
        course: "JavaScript",
        marks: 88,

        studentsDetails: function () {
            console.log("Student ID: ", this.id);
            console.log("Student Name: ", this.name);
            console.log("Student Age: ", this.age);
            console.log("Student Course: ", this.course);
            console.log("Student Marks: ", this.marks);
        }
    },

    {
        id: 102,
        name: "Dinesh",
        age: 18,
        course: "Web Devlopment",
        marks: 65,

        studentsDetails: function () {
            console.log("Student ID: ", this.id);
            console.log("Student Name: ", this.name);
            console.log("Student Age: ", this.age);
            console.log("Student Course: ", this.course);
            console.log("Student Marks: ", this.marks);
        }
    },

    {
        id: 103,
        name: "Shivam",
        age: 28,
        course: "Software Development",
        marks: 69,

        studentsDetails: function () {
            console.log("Student ID: ", this.id);
            console.log("Student Name: ", this.name);
            console.log("Student Age: ", this.age);
            console.log("Student Course: ", this.course);
            console.log("Student Marks: ", this.marks);
        }
    }
];

// 1. Add Student 

function addStudent(id, name, age, course, marks) {

    //  Check Duplicate ID

    for (let student of students) {
        if (student.id === id) {
            console.log(`Duplicate ID`);
            return;
        }
    }

    let newStudent = {
        id: id,
        name: name,
        age: age,
        course: course,
        marks: marks,

        studentsDetails: function () {
            console.log("Student ID: ", this.id);
            console.log("Student Name: ", this.name);
            console.log("Student Age: ", this.age);
            console.log("Student Course: ", this.course);
            console.log("Student Marks: ", this.marks);
        }

    };

    students.push(newStudent);

    console.log(`Student Added Successfully!`);
}

// 2. UPDATE STUDENT

function updateStudent(id, name, course, marks) {
    for (let student of students) {
        if (student.id === id) {
            student.name = name;
            student.course = course;
            student.marks = marks;

            console.log(`Student Updated Successfully!`);
            return;
        }
    }

    console.log(`Student Not Found!`);

}


// 3. DELETE STUDENT

function deleteStudent(id) {

    for (let i = 0; i < students.length; i++) {

        if (students[i].id === id) {

            students.splice(i, 1);

            console.log(`Student Deleted Successfully!`);
            return;
        }

    }
    console.log("Student Not Found!");
}

// 4. Display Stdents

function studentsDetails() {

    console.log(`\nALL STUDENTS DETAILS`);

    for (let student of students) {
        console.log(`------------------------`);
        console.log("ID\t\t: ", student.id);
        console.log("Name\t: ", student.name);
        console.log("Age\t\t: ", student.age);
        console.log("Course\t: ", student.course);
        console.log("Marks\t: ", student.marks);

    }
}

// 5. DISPLAY OBJECT DETAILS

function displayObjectDetails(id) {

    console.log(`\nSTUDENT OBJECT DETAILS`);

    for (let student of students) {
        if (student.id === id) {
            for (let key in student) {
                console.log(`${key} : ${student[key]}`);
            }
            return;
        }
    }
    console.log("Student Not Found!");
}

// 6. RESULT CALCULATION

function calculateResult() {

    console.log("STUDENT RESULTS");

    for (let student of students) {

        if (student.marks >= 35) {

            console.log(`${student.name}\t: Pass`);

        } else {

            console.log(`${student.name}\t: Fail`);

        }
    }
}

// 7. Find Topper
function findTopper() {
    
    let topper = students[0];

    for(let student of students){

        if (student.marks > topper.marks) {
            topper = student;
        }
    }

    console.log(`\n======= Student Topper =======`);

    console.log(`ID: ${topper.id}`);
    console.log(`Name: ${topper.name}`);
    console.log(`Age: ${topper.age}`);
    console.log(`Course: ${topper.course}`);
    console.log(`Marks: ${topper.marks}`);
       
}

// 8. THIS KEYWORD
// Calling Method Inside Student Object

function showStudentDetails(id) {
    for (let student of students) {

        if (students.id === id) {

            student.studentsDetails();
            return;
        }
    }
}

// console.log(students);

console.log("===== STUDENT MANAGEMENT SYSTEM =====");

// Display All Students
studentsDetails();

// Add New Student
addStudent(104, "Rajan", 26, "Programmer", 90);

// Display All updated Students
studentsDetails();

// Update Student
updateStudent(101, "Rahul Kumar", "JavaScript", 88);

// Display All updated Students
studentsDetails();

// Delete Student
deleteStudent(101);

// Display All updated Students
studentsDetails();

// DISPLAY OBJECT DETAILS
displayObjectDetails(102);

// Calculate Pass / Fail
calculateResult();

// Find Topper
findTopper();

// Display All updated Students
studentsDetails();

// Show Details Using this Keyword
showStudentDetails(101);