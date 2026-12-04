let array = [10, 20, 30, 40, 50];
let name = ["Rajan", "sneh", "Jaymit", "Jainesh"];

// array.copyWithin(0, 1, 3);
console.log(array);

array.push(60, 70, 80, 90, 100);
console.log(array);

let marge = array.concat(name);
console.log(marge);

let result = marge.slice(10, 14);
console.log(result);

result.splice(0, 0, "Mohit", "Ranjan");
console.log(result);

marge.splice(2,1);

console.log(result.toString(result));


// let length = array.length;
// console.log(array);

// array.push(60, 70);
// console.log(array);

// array.pop();
// console.log(array);

// array.unshift(5,50)
// console.log(array);

// array.shift();
// array.shift();
// console.log(array);

// array.pop();
// console.log(array);

// let marge = array.concat(name);
// console.log(marge);




// console.log(length);



// console.log(array.at(0));

// console.log(array.join(" + "));



// for (let i = 0; i < array.length; i++) {
//     console.log(array[i]);
    
    
// }

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     console.log(array.toString(array[i]));
    
// }

let numbers = [10, 20, 30, 40, 50];

// forEach
numbers.forEach((value) => {
    console.log(value);
});

// map
let double = numbers.map((value) => {
    return value * 2;
});

console.log(double);

// filter
let even = numbers.filter((value) => {
    return value % 2 === 0;
});

console.log(even);