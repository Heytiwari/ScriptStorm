// let submit = document.querySelector("#submit");

// console.log(submit);

// // submit.forEach((submit) => {
// //         submit.style.color = "green";
// //     });

// submit.addEventListener("click", () => {
//     // console.log("Submited Successfully...");
    
//     document.write("Submited Successfully...");
//     submit.style.color = "green";
// })


// function btnClick() {
//     const btnClick = document.getElementById("click");
//     btnClick.innerText = "Clicked done....";
// }


// let alertBtn = document.querySelector('#alert-btn');

// alertBtn.addEventListener("click", () => {
//     alert("Are you sure....");
// })

const submitBtn = document.querySelector("#submit-btn");
const msg = document.querySelector("#msg");

submitBtn.addEventListener("click", (event) => {
    // event.preventDefault();
    msg.innerHTML = "Form Submited Successfully..";

    document.getElementById("email").value = ""
    document.getElementById("password").value = ""
    

    console.log(document.getElementById("check-box").checked)

    document.getElementById("check-box").checked = false;
    // document.write(`Form Submited Successfully..`);
});





    