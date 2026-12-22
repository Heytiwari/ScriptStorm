const colorBox = document.querySelector(".color-box");

colorBox.style.width = "300px";
colorBox.style.height = "200px";
colorBox.style.border = "2px solid black";
colorBox.style.borderRadius = "5px";

let btnGroup = document.querySelector(".btn-group");

btnGroup.style.marginTop = "30px";
btnGroup.style.display = "flex";
btnGroup.style.justifyContent = "center";
btnGroup.style.alignItems = "center";
btnGroup.style.gap = "20px"


let red = document.querySelector(".red");

red.style.width = "30px";
red.style.height = "30px";
red.style.borderRadius = "50%";
red.style.border = "none";
red.style.backgroundColor = "red";
red.style.cursor = "pointer";


// red.addEventListener('click', () => {
//     colorBox.style.backgroundColor = "red";
//     colorBox.style.border = "2px solid red";
// });


let blue = document.querySelector(".blue")

blue.style.width = "30px";
blue.style.height = "30px";
blue.style.borderRadius = "50%";
blue.style.border = "none";
blue.style.backgroundColor = "blue";
blue.style.cursor = "pointer";

// blue.addEventListener('click', () => {
//     colorBox.style.backgroundColor = "blue";
//     colorBox.style.border = "2px solid blue";
// });

let grey = document.querySelector(".grey")

grey.style.width = "30px";
grey.style.height = "30px";
grey.style.borderRadius = "50%";
grey.style.border = "none";
grey.style.backgroundColor = "grey";
grey.style.cursor = "pointer";

// grey.addEventListener('click', () => {
//     colorBox.style.backgroundColor = "grey";
//     colorBox.style.border = "2px solid grey";
// });

let black = document.querySelector(".black")

black.style.width = "30px";
black.style.height = "30px";
black.style.borderRadius = "50%";
black.style.border = "none";
black.style.backgroundColor = "black";
black.style.cursor = "pointer";

// black.addEventListener('click', () => {
//     colorBox.style.backgroundColor = "black";
//     colorBox.style.border = "2px solid black";
// });


// let body = document.querySelector("body");
// body.addEventListener('click', () => {
//     colorBox.style.backgroundColor = "transparent";
//     // colorBox.style.border = "2px solid black";
// colorBox.style.width = "200px"
// });


let buttons = document.querySelectorAll(".btn-group button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        colorBox.style.backgroundColor = button.className;
        colorBox.style.border = `2px solid ${button.className}`;
    });
});



let resetBtn = document.querySelector(".reset");

resetBtn.style.marginTop = "20px";
resetBtn.style.width = "23%";
resetBtn.style.height = "30px";
resetBtn.style.border = "2px solid rgb(17, 88, 210)";
resetBtn.style.backgroundColor = "transparent";
resetBtn.style.borderRadius = "50px";
resetBtn.style.color = "rgb(17, 88, 210)";
resetBtn.style.fontWeight = "bold";
resetBtn.style.cursor = "pointer";
resetBtn.style.transition = "all 1s ease"


resetBtn.addEventListener('click', () => {
    colorBox.style.backgroundColor = "transparent";
    colorBox.style.border = "2px solid black";
});

resetBtn.addEventListener('mouseover', () => {
    resetBtn.style.backgroundColor = "rgb(17, 88, 210)";
    resetBtn.style.color = "white";
});

resetBtn.addEventListener('mouseout', () => {
    resetBtn.style.border = "2px solid rgb(17, 88, 210)";
    resetBtn.style.backgroundColor = "transparent";
    resetBtn.style.color = "rgb(17, 88, 210)";
});