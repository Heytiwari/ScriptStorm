let students = [
    {
        id: 101,
        name: "Rajan",
        age: 26,
        course: "Java",
        marks: 78,

        displayDetails: function () {
            console.log(`Student ID: ${this.id}`);
            console.log(`Student Name: ${this.name}`);
            console.log(`Student Age: ${this.age}`);
            console.log(`Student Course: ${this.course}`);
            console.log(`Student Marks: ${this.marks}`);    
        }
    },
    {
        id: 102,
        name: "Rajnan",
        age: 23,
        course: "JavaScript",
        marks: 88,

        displayDetails: function () {
            console.log(`Student ID: ${this.id}`);
            console.log(`Student Name: ${this.name}`);
            console.log(`Student Age: ${this.age}`);
            console.log(`Student Course: ${this.course}`);
            console.log(`Student Marks: ${this.marks}`);    
        }
    },
];

// Add student

function addStudent(id, name, age, course, marks) {
    
    for(let student of students){
        if (student.id === id) {
            console.log(`This Student ID is already Exits!`);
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
            console.log(`Student ID: ${this.id}`);
            console.log(`Student Name: ${this.name}`);
            console.log(`Student Age: ${this.age}`);
            console.log(`Student Course: ${this.course}`);
            console.log(`Student Marks: ${this.marks}`);    
        }
    };
    students.push(newStudent);
    console.log(`\nStudent Added Successfully!`);
    
}

// update student

function updateStudent(id, name, age, course, marks) {
    
    for(let student of students){
        if (student.id === id) {

            student.id = id;
            student.name = name;
            student.age = age;
            student.course = course;
            student.marks = marks;

            console.log(`\nStudent Updated Successfully!`);
            return;            
        }
    }
}

// delete Student

function deleteStudent(id) {

    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            students.splice(i, 1);
            console.log(`\nStudent Deleted Successfully`);          
            return;
        }
        
    }
    console.log(`\nStudent Not Found!`); 
}

// display student

function displayDetails() {
    console.log(`==== All Students ====`);
    for(let student of students){
        console.log(`------------------------`);
        console.log(`Student ID\t\t: ${student.id}`);
        console.log(`Student Name\t: ${student.name}`);
        console.log(`Student Age\t\t: ${student.age}`);
        console.log(`Student Course\t: ${student.course}`);
        console.log(`Student Marks\t: ${student.marks}`);
        
        
    }
}

// console.log(students);

displayDetails();
addStudent(103, "Mohit", 23, "Python", 70);
displayDetails();
updateStudent(101, "Rajan Tiwari", 25, "Programmer", 99);
displayDetails();
deleteStudent(101);
displayDetails();
