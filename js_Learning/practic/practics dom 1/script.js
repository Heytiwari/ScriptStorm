console.log(window.document);

let heading = document.getElementById("heading");

heading.innerText = "Hello JavaScript"; // replace content inside tag 
console.log(heading);

heading.classList.add('text-center', 'grid'); // add class name
console.log(heading);

heading.classList.replace('text-center', 'flex'); // replace class name
console.log(heading);

heading.id = 'heading1'; // replace id name
console.log(heading);

heading.setAttribute("id", 'heading1 heading2'); // add extra id name
console.log(heading);


heading.classList.remove('flex'); // remove class name
console.log(heading);

heading.setAttribute("class", 'grid item-center'); // add extra class name
console.log(heading);



console.log("ID : ", heading.id);
console.log("Class Name : ", heading.className);
console.log("Class : ", heading.classList);

console.log("");


console.log('Get Atribute: ', heading.getAttribute('id'));
console.log('Get Atribute: ', heading.getAttribute('class'));
console.log("");


heading.style.backgroundColor = "cyan";
heading.style.color = "grey";
// heading.style.display = "inline-block";
heading.style.padding = "10px 15px";
heading.style.border = "2px solid grey";
heading.style.borderRadius = "10px"
heading.style.display = "flex";
heading.style.justifyContent = "center";


let para = document.querySelector(".para");

para.style.color = "red";
para.style.textAlign = "center";

// btn

let btn = document.querySelector("button");
let msg = document.querySelector("#msg");

btn.style.padding = "10px 15px";
btn.style.backgroundColor = "blue";
btn.style.color = "white";
btn.style.fontWeight = "bold";
btn.style.borderRadius = "10px"
btn.style.cursor = "pointer";
btn.style.border = "none";
btn.style.display = "flex";
btn.style.justifyContent = "center"
btn.style.alignItems = "center";

btn.addEventListener('click', (e) => {
    e.preventDefault();
    btn.style.color = "blue";
    btn.style.backgroundColor = "transparent";
    btn.style.border = "2px solid blue";


    msg.innerText = "Submited Successfully";

});

let secondBtn = document.querySelector("#second-btn");

secondBtn.style.padding = "10px 30px";
secondBtn.style.backgroundColor = "blue";
secondBtn.style.color = "white";
secondBtn.style.border = "none";
secondBtn.style.borderRadius = "10px"

secondBtn.addEventListener('mouseover', () => {
    secondBtn.style.cursor = "pointer";
    secondBtn.style.backgroundColor = "red"
    secondBtn.style.transition = "all 1s ease";

});

secondBtn.addEventListener('mouseout', () => {
    secondBtn.style.backgroundColor = "blue";
});


let div = document.querySelector("div");

let scale = 1;
div.style.width = "100px";
div.style.height = "100px";
div.style.margin = "100px";
div.style.backgroundColor = "grey";
div.style.borderRadius = "10px";

div.addEventListener('mouseover', () => {
    // if (scale <= 2) {
    //     scale += 0.1;    
    // }
    // div.style.scale = scale;
    div.style.cursor = "pointer";
    div.style.backgroundColor = "red";
    div.style.transition = "all 1s ease";
    div.style.width = "300px";
});

div.addEventListener('mouseout', () => {
    div.style.scale = "1";
    div.style.cursor = "pointer";
    div.style.backgroundColor = "grey";
    div.style.width = "100px";
});