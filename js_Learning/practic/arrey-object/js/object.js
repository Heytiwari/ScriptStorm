/* 
    Object:

        => Object is  Date Structure to store data key and value pair.
        => Key must be unique.
        => to used for created object {} (curly brases).

        Syntex:

        let objectName = {
            key1 :  value,
            key2 :  value,
            key3 :  value,
            ......
        }
*/

let studentDetails = {
    GRID: 13643,
    fName: "Rajan",
    mName: "Kumar",
    lName: "Tiwari",
    email: "hellotiwari94@gmail.com",
    phone: 9430571010,
    course: "Mater in Full Stack Development",
    isPlaced: false,
    isNSDC: true,
    joinDate: new Date(Date.now())
}






// console.log(studentDetails);

studentDetails.fathername = "Madhusudan Tiwari";

delete studentDetails.fathername;




// let result = Object.entries(studentDetails).flat();
// console.log(result);


// let result = Object.entries(studentDetails).flat();
// console.log(result);


let student = [["fName", "Rajan"], ["lName", "Tiwari"], ["age", 30], ["course", "Software Engineer"]];

let result = Object.fromEntries(student);
console.log(result);


// document.write(
//     `<div>
//         <div>
//             <h4> ${studentDetails.fName.toUpperCase()} ${studentDetails.mName.toUpperCase()} ${studentDetails.lName.toUpperCase()}</h4>
//             <p><strong>GRID :</strong> ${studentDetails.GRID}</p>
//         </div>
//         <div>
//             <p><strong>Email :</strong> ${studentDetails.email}</p>
//             <p><strong>Contact :</strong> ${studentDetails.phone}</p>
//             <p><strong>Course :</strong> ${studentDetails.course}</p>
//             <p><strong>Plased :</strong> ${studentDetails.course ? "Sucess" : "Pending"}</p>
//             <p><strong>NSDC :</strong> ${studentDetails.course ? "Completed" : "Pending"}</p>
//             <p><strong>NSDC :</strong> ${studentDetails.joinDate}</p>
//         </div>
//     </div>`
// );

// let objKeyArray = Object.keys(studentDetails);

// console.log(objKeyArray);
// console.log(objKeyArray.length);

// let objValueArray = Object.values(studentDetails);

// console.log(objValueArray);

log






