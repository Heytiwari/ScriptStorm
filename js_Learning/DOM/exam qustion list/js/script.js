let allQuestions = [
    {
        question: "What is JavaScript?",
        option: ["Programming Language", "Markup Language", "Styling Language", "Database"],
        answer: 0
    },
    {
        question: "Which keyword is used to declare a variable?",
        option: ["var", "int", "string", "define"],
        answer: 0
    },
    {
        question: "Which symbol is used for single-line comments?",
        option: ["<!-- -->", "//", "/* */", "#"],
        answer: 1
    },
    {
        question: "Which method is used to print output in the console?",
        option: ["print()", "echo()", "console.log()", "document.write()"],
        answer: 2
    },
    {
        question: "Which keyword is used to declare a constant?",
        option: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        question: "What is the correct extension of a JavaScript file?",
        option: [".java", ".js", ".html", ".css"],
        answer: 1
    },
    {
        question: "Which operator is used for addition?",
        option: ["-", "*", "+", "/"],
        answer: 2
    },
    {
        question: "Which data type stores true or false?",
        option: ["String", "Number", "Boolean", "Object"],
        answer: 2
    },
    {
        question: "Which method converts a string into an integer?",
        option: ["parseInt()", "toString()", "parseFloat()", "NumberString()"],
        answer: 0
    },
    {
        question: "Which method is used to find the length of a string?",
        option: ["size", "length", "count()", "index()"],
        answer: 1
    },
    {
        question: "Which keyword is used for a function declaration?",
        option: ["function", "method", "define", "func"],
        answer: 0
    },
    {
        question: "Which loop executes at least once?",
        option: ["for", "while", "do...while", "for...in"],
        answer: 2
    },
    {
        question: "Which operator checks both value and data type?",
        option: ["==", "=", "===", "!="],
        answer: 2
    },
    {
        question: "Which method adds an element at the end of an array?",
        option: ["pop()", "push()", "shift()", "unshift()"],
        answer: 1
    },
    {
        question: "Which method removes the last element from an array?",
        option: ["push()", "shift()", "pop()", "slice()"],
        answer: 2
    },
    {
        question: "Which method adds an element at the beginning of an array?",
        option: ["push()", "unshift()", "pop()", "shift()"],
        answer: 1
    },
    {
        question: "Which method removes the first element from an array?",
        option: ["pop()", "push()", "shift()", "unshift()"],
        answer: 2
    },
    {
        question: "What is the index of the first element in an array?",
        option: ["1", "-1", "0", "2"],
        answer: 2
    },
    {
        question: "Which method converts a string into uppercase?",
        option: ["toLowerCase()", "toUpperCase()", "upper()", "capitalize()"],
        answer: 1
    },
    {
        question: "Which method converts a string into lowercase?",
        option: ["toUpperCase()", "lower()", "toLowerCase()", "small()"],
        answer: 2
    },
    {
        question: "Which function is used to execute code after a delay?",
        option: ["setInterval()", "setTimeout()", "clearTimeout()", "delay()"],
        answer: 1
    },
    {
        question: "Which function repeatedly executes code after a time interval?",
        option: ["setTimeout()", "clearInterval()", "setInterval()", "repeat()"],
        answer: 2
    },
    {
        question: "Which method selects an HTML element by ID?",
        option: ["querySelectorAll()", "getElementById()", "getElementsByClassName()", "getElementByTag()"],
        answer: 1
    },
    {
        question: "Which property changes the text content of an element?",
        option: ["innerHTML", "textContent", "innerText", "All of these"],
        answer: 3
    },
    {
        question: "Which event occurs when a user clicks an element?",
        option: ["mouseover", "change", "click", "keydown"],
        answer: 2
    },
    {
        question: "Which keyword is used to return a value from a function?",
        option: ["break", "return", "continue", "value"],
        answer: 1
    },
    {
        question: "What is the output of typeof 100?",
        option: ["string", "boolean", "number", "undefined"],
        answer: 2
    },
    {
        question: "Which value represents an empty or missing value?",
        option: ["null", "true", "100", "NaN"],
        answer: 0
    },
    {
        question: "Which method creates a new array by transforming elements?",
        option: ["filter()", "map()", "find()", "forEach()"],
        answer: 1
    },
    {
        question: "Which method returns the first element that matches a condition?",
        option: ["map()", "forEach()", "find()", "reduce()"],
        answer: 2
    }
];

const questionNumber = document.querySelector(".question-label");
const question = document.getElementById("question");
const option = document.querySelectorAll("li span");
const previewBtn = document.getElementById("btn-preview");
const nextBtn = document.getElementById("btn-next");

let currentIndex = 0;


const loadQuestion = () => {
    const radio = document.querySelector("input[type='radio']:checked");

    if (radio) {
        radio.checked = false;
    }

    questionNumber.textContent = `0${currentIndex + 1}`;

    const currentQuestion = allQuestions[currentIndex];

    console.log(currentQuestion);

    question.textContent = currentQuestion.question;
    option.forEach((span, index) => {
        span.textContent = currentQuestion.option[index];
    });

}

nextBtn.addEventListener('click', () => {
    if (currentIndex === allQuestions.length - 1) {
        nextBtn.textContent = "Submit";
        nextBtn.style.background = "green";
    }

    if (currentIndex < allQuestions.length) {
        currentIndex++;
        loadQuestion();
    } else {
        alert("Quiz Submited Successfully..");
    }
});

// Preview Button
previewBtn.addEventListener('click', () => {

    if (currentIndex > 0) {

        currentIndex--;
        loadQuestion();

    }

});


loadQuestion();