// Problem: Write a Program to find the duplicate element from a given array.

let arr = [10, 20, 30, 40, 50, 5, 5, 30, 20];

for (let i = 0; i < arr.length; i++) {
    
    for (let j = i + 1; j < arr.length; j++) {

        if (arr[i] === arr[j]) {
            console.log(`Duplicate Element: ${arr[i]}`);
            
        }
    }
    
}