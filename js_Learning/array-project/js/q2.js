// Problem: Write a Program to find the largest element from a given array.


let arr = [10, 30 , 5, 50, 20, 40, 60, 70];

let largest = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }    
}

console.log(`Largest Element: ${largest}`);
