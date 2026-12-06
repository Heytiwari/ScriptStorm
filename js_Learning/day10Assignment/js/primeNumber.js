// for (let num = 2; num <= 100; num++) {
//     let count = 0;

//     for (let i = 1; i <= num; i++) {
//         if (num % i === 0) {
//             count++;
//         }
//     }
//     if (count === 2) {
//         document.write(`${num} <br>`);
//     }
// }



// let num1 = +prompt(`Enter first number: `);

// for (let num = 2; num <= num1; num++) {

//     let count = 0;

//     for (let i = 1; i <= num; i++) {

//         if (num % i === 0) {
//             count++;
//         }
//     }

//     if (count === 2) {
//         console.log(num, "is prime number.");
//     }
// }



let num1 = +prompt(`Enter first number: `);
let num2 = +prompt(`Enter second number: `);

let digit = 0;

for (let num = num1; num <= num2; num++) {

    let count = 0;

    for (let i = 1; i <= num; i++) {

        if (num % i === 0) {
            count++;
        }
    }

    if(count === num1){
        digit++;
    }
    
}

document.write(`Total Digit of number : ${digit}`);




