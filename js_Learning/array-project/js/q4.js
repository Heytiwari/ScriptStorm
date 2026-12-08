// Problem: Write a Program to find the minimum element from a given array.


let arr = [10, 30, 5, 20, 50, 70, 40, 60];

let min = arr[0];

for (let i = 0; i < arr.length; i++) {
    
    if (arr[i] < min) {
        min = arr[i];
    }
}

console.log(`Minimum Element: ${min}`);
