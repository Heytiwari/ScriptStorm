// Problem: Write a Program to sum of elements for even indexes from a given array


let arr = [10, 11, 21, 20, 30, 35];

let sum = 0; // 10 + 20 + 30 = 60 

for (let i = 0; i < arr.length; i++) {
    
    if (arr[i] % 2 === 0) {
        sum = sum + arr[i];
    }
}

console.log(`Sum of Elements for even indexes: ${sum}`);
