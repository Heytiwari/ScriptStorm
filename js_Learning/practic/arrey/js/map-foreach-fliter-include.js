let numbers = [10, 20, 30, 40]
// console.log(numbers);


// let result = numbers.includes(20);
// console.log(result);

// let map = numbers.map((num) => {
//     // return num * 2;
//     if (num % 2 === 0) {
//         return num / 2;
//     }
//     // return num;
// });

// console.log(map);

// let newForEach = numbers.forEach((num, index) => {
//     if (num % 2 === 0) {
//         console.log(num);    
//     }
// })
// console.log(newForEach);


const voted = numbers.filter((age) => {

    if (age >= 18) {
        console.log(`you are voted.`);   
    }
    // (age >= 18)?console.log(`you are eligible for vote.`) : console.log(`you are not eligible for vote.`);   
});

// console.log(voted);




