
let array = [10, 20, 30, 40, 50];
let fruits = ["Apple", "kiwi", "Mango", "Banana", "Orange", "Gava"];

array.push(60, 70, 80); 
array.pop();

array.unshift(2, 4, 6, 8);
array.shift();

console.log("Position In 2nd number index: ", array.at(2));
console.log("Position In 2nd number index: ", array.at([]));

let margeArray = array.concat(fruits);

console.log(margeArray);
console.log(margeArray.join(" - "));



let length = array.length;

console.log(array);
console.log(length);


// let length = 0;

// for (let i = 0; i < array.length; i++) {
//     console.log(array[i]);
    
// }

// while(array !== 0) {
//     // console.log(array[i]);

//     array = Math.floor(array / 10);
//     length++;   
// }


// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     console.log(array.toString(array[i]));
    
// }

for (let i = 0; i < margeArray.length; i++) {
    const element = margeArray[i];
    console.log(margeArray.toString(margeArray[i]));
    
}


