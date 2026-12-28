
const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".button");
const acBtn = document.querySelector(".ac-button");
const decrement = document.querySelector("#decrement");

let count = "";

// Display update function
function updateDisplay() {
    display.innerText = count || "0";
}

// ac button

function acButton() {
    count = "";
    updateDisplay();
}


function addition(a, b) {
    return a + b;
}


let add = addition( 10, 20);

console.log(add);


