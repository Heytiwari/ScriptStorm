// Problem: Write a Program to find all the negative elements from a given array.

let arr = [10, -20, 30, -40, 50, -60, 70];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
        console.log("Nigetive Element: ", arr[i]);   
    }    
}