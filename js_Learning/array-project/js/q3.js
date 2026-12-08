// Problem: Write a Program to find the maximum element from a given array.


let arr = [10, 30, 5, 20, 50, 70, 40, 60];

let max = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }

}

console.log(`Maximum Element: ${max}`);
