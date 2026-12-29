
const buttons = document.querySelectorAll(".button");
const acBtn = document.querySelector(".ac-button");
const decrement = document.querySelector("#decrement");

let count = "";

// Display update function
function updateDisplay() {

    let display = document.querySelector("#display");
    display.innerText = count || "0";
}

// ac button

function acButton() {
    count = "";
    updateDisplay();
}

acBtn.addEventListener('click', () => {
    acButton();
});

//delate/decrement btn
function deleteNumber() {
    // count.toString();

    console.log(count);
    console.log(typeof count);


    count = count.slice(0, -1);

    console.log(count);

    updateDisplay();
};

decrement.addEventListener('click', () => {
    deleteNumber();
});

// nomeric value 
function mathDisplay(value) {
    if (count.length < 25) {
        count += value;
    }
    updateDisplay();
}

//button
buttons.forEach((button) => {
    button.addEventListener('click', () => {
        let value = button.dataset.value;

        if (value === undefined) {
            return;
        }
        if (value !== "equal") {
            mathDisplay(value);
        } else {
            let answer = document.querySelector("#display").innerText;

            // console.log(answer);


            answer = math.evaluate(answer);

            // console.log(answer);

            document.querySelector("#display").innerText = `${answer}`
            count = `${answer}`;
        }
    });
});

