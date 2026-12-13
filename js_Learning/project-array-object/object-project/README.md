# Student Management System

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge&logo=javascript)
![Difficulty](https://img.shields.io/badge/Difficulty-Beginner-brightgreen?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-blue?style=for-the-badge)

A beginner-friendly **Student Management System** built using JavaScript Objects, Arrays, Loops, and Functions. This project performs basic student record operations such as adding, updating, deleting, displaying students, calculating results, and finding the topper.

---

## 📌 Problem Description

Create a JavaScript program called **Student Management System** using Objects, Arrays, Loops, and Functions.

The program includes the following operations:

| No. | Task | Marks |
|:---:|---|:---:|
| 01 | Add Student (prevent duplicate IDs) | 2 |
| 02 | Update Student details | 2 |
| 03 | Delete Student using ID | 1 |
| 04 | Display all students using `for...of` | 1 |
| 05 | Display selected student object details using `for...in` | 1 |
| 06 | Calculate Pass/Fail result | 1 |
| 07 | Find the student with the highest marks (Topper) | 1 |
| 08 | Use the `this` keyword inside a student object method | 1 |
| | **Total** | **10** |

---

## 📂 Project Structure

```text
student-management-system/
│
├── js/
│   └── student.js
│
├── screenshots/
│   └── student-management-system.png
│
├── index.html
└── README.md
```

---

## 💻 JavaScript Code

**File:** `js/student.js`

```javascript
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
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br><br>`);
        }
    },

    {
        id: 102,
        name: "Dinesh",
        age: 18,
        course: "Web Devlopment",
        marks: 65,

        studentsDetails: function () {
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br> <br>`);
        }
    },

    {
        id: 103,
        name: "Shivam",
        age: 28,
        course: "Software Development",
        marks: 69,

        studentsDetails: function () {
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br><br>`);
        }
    }
];

// 1. ADD STUDENT

function addStudent(id, name, age, course, marks) {

    // Check Duplicate ID

    for (let student of students) {
        if (student.id === id) {
            document.write(`Duplicate ID`);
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
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br><br>`);
        }

    };

    students.push(newStudent);

    document.write(`<br> Student Added Successfully! <br>`);
}

// 2. UPDATE STUDENT

function updateStudent(id, name, course, marks) {
    for (let student of students) {
        if (student.id === id) {
            student.name = name;
            student.course = course;
            student.marks = marks;

            document.write(`<br> Student Updated Successfully! <br>`);
            return;
        }
    }

    document.write(`<br> Student Not Found! <br>`);
}

// 3. DELETE STUDENT

function deleteStudent(id) {

    for (let i = 0; i < students.length; i++) {

        if (students[i].id === id) {

            students.splice(i, 1);

            document.write(`<br> Student Deleted Successfully! <br>`);
            return;
        }

    }
    document.write("<br> Student Not Found! <br>");
}

// 4. DISPLAY STUDENTS

function studentsDetails() {

    document.write(`<br> ALL STUDENTS DETAILS <br>`);

    for (let student of students) {
        document.write(`------------------------ <br>`);
        document.write(`ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:  ${student.id} <br>`);
        document.write(`Name &nbsp;&nbsp;&nbsp;: ${student.name} <br>`);
        document.write(`Age&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${student.age} <br>`);
        document.write(`Course &nbsp;: ${student.course} <br>`);
        document.write(`Marks &nbsp;&nbsp: ${student.marks} <br>`);

    }
}

// 5. DISPLAY OBJECT DETAILS

function displayObjectDetails(id) {

    document.write(`<br> STUDENT OBJECT DETAILS <br>`);
    document.write(`------------------------ <br>`);

    for (let index in students) {
        if (students[index].id === id) {
            students[index].studentsDetails();
            return;

        }
    }
    document.write("Student Not Found!");
}

// 6. RESULT CALCULATION

function calculateResult() {

    document.write(`<br> STUDENT RESULTS <br>`);
    document.write(`------------------------ <br>`);

    for (let student of students) {

        if (student.marks >= 35) {

            document.write(`${student.name} : Pass <br>`);

        } else {

            document.write(`${student.name} : Fail <br>`);

        }
    }
}

// 7. FIND TOPPER

function findTopper() {

    let topper = students[0];

    for (let student of students) {

        if (student.marks > topper.marks) {
            topper = student;
        }
    }

    document.write(`<br> STUDENT TOPPER <br>`);
    document.write(`------------------------ <br>`);

    document.write(`ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${topper.id} <br>`);
    document.write(`Name &nbsp;&nbsp;&nbsp;: ${topper.name} <br>`);
    document.write(`Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${topper.age} <br>`);
    document.write(`Course &nbsp;: ${topper.course} <br>`);
    document.write(`Marks &nbsp;&nbsp;: ${topper.marks} <br>`);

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

// PROGRAM EXECUTION

document.write("===== STUDENT MANAGEMENT SYSTEM ===== <br>");

// Display All Students
studentsDetails();

// Add New Student
addStudent(104, "Rajan", 26, "Programmer", 90);

// Display All Updated Students
studentsDetails();

// Update Student
updateStudent(101, "Rahul Kumar", "JavaScript", 88);

// Display All Updated Students
studentsDetails();

// Delete Student
deleteStudent(101);

// Display All Updated Students
studentsDetails();

// Display Object Details
displayObjectDetails(103);

// Calculate Pass / Fail
calculateResult();

// Find Topper
findTopper();

// Display All Updated Students
studentsDetails();

// Show Details Using this Keyword
showStudentDetails(101);
```

---

## 📸 Program Output

Add your program output screenshot to the `screenshots` folder using the filename `student-management-system.png`.

![Student Management System Output](./screenshorts/student-management-system.png)

---

## ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Create a `students` array containing student objects with ID, name, age, course, and marks. |
| 02 | Use `addStudent()` to add a new student and check whether the ID already exists. |
| 03 | Use `updateStudent()` to find a student by ID and update their name, course, or marks. |
| 04 | Use `deleteStudent()` to find a student by ID and remove the object with `splice()`. |
| 05 | Use `studentsDetails()` and a `for...of` loop to display all student records. |
| 06 | Use `displayObjectDetails()` to find a student and call that student's `studentsDetails()` method. |
| 07 | Use `calculateResult()` to display Pass for marks of 35 or above, otherwise Fail. |
| 08 | Use `findTopper()` to compare marks and display the student with the highest marks. |
| 09 | Use the `studentsDetails()` object method and `this` keyword to access the current student's properties. |

---

## 🧠 Concepts Used

- JavaScript Objects
- JavaScript Arrays
- Functions
- `for` Loop
- `for...of` Loop
- `for...in` Loop
- `if...else` Conditions
- Object Properties and Methods
- `this` Keyword
- Array `push()` Method
- Array `splice()` Method
- Array Traversal
- Duplicate ID Checking
- Comparison Operators (`===`, `>`, `>=`)
- Template Literals
- DOM Output using `document.write()`

---

## 📊 Complexity Analysis

Let `n` be the number of students in the array.

| Operation | Time Complexity | Explanation |
|---|:---:|---|
| Add Student | `O(n)` | Checks existing student IDs before adding a new student. |
| Update Student | `O(n)` | May check each student until the matching ID is found. |
| Delete Student | `O(n)` | Searches for the student and removes the matching array element. |
| Display Students | `O(n)` | Visits every student once. |
| Display Object Details | `O(n)` | Searches the student array for the matching ID. |
| Result Calculation | `O(n)` | Checks the marks of every student. |
| Find Topper | `O(n)` | Compares every student's marks. |

**Space Complexity:** `O(n)` for storing the student objects in the array. The additional working space for these operations is generally `O(1)`.

---

## 🎯 Learning Outcome

Learned how to create and manage student records using JavaScript objects and arrays. Practiced adding, updating, deleting, and displaying records with functions and loops. Also learned to calculate Pass/Fail results, find the topper, and use the `this` keyword inside object methods.

---

## Explanation VIdeo Link

https://drive.google.com/file/d/1xtXk-s03tPtMFBjmnXTfb9RfCmuFjyAE/view?usp=sharing

---

## 👨‍💻 About Me

**Rajan Kumar Tiwari**

Frontend Developer | Aspiring Full Stack Developer

I am a passionate developer currently learning and practicing web development. I enjoy solving programming problems and improving my problem-solving skills through daily coding practice.

---

## 🌐 Connect With Me

- **GitHub:** [@Heytiwari](https://github.com/Heytiwari)
- **LinkedIn:** [Rajan Kumar Tiwari](https://www.linkedin.com/in/rajan-kumar-tiwari-740644349/)

---

## 🚀 Keep Learning & Keep Growing!

> "Every expert was once a beginner. Keep coding and never give up!"

⭐ **Happy Coding!** 💙

---

**Created with ❤️ by Rajan Kumar Tiwari**
