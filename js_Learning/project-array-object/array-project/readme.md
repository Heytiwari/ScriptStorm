# JavaScript Array Practice

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge&logo=javascript)
![Difficulty](https://img.shields.io/badge/Difficulty-Beginner-brightgreen?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-blue?style=for-the-badge)

A collection of eight beginner-friendly JavaScript array programs. These exercises focus on array traversal, loops, conditions, comparisons, and problem-solving.

## 📂 Project Structure

```text
array-project/
│
├── js/
│   ├── q1.js
│   ├── q2.js
│   ├── q3.js
│   ├── q4.js
│   ├── q5.js
│   ├── q6.js
│   ├── q7.js
│   └── q8.js
│
├── screenshorts/
│   ├── q1.png
│   ├── q2.png
│   ├── q3.png
│   ├── q4.png
│   ├── q5.png
│   ├── q6.png
│   ├── q7.png
│   └── q8.png
│
├── index.html
└── README.md
```

---

---

## 1. Find Negative Elements in an Array

### 📌 Problem Description

Write a JavaScript program to find and display all negative elements from a given array.

### 💻 JavaScript Code

**File:** `js/q1.js`

```javascript
let arr = [10, -20, 30, -40, 50, -60, 70];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
        console.log(arr[i]);
    }
}
```

---

### 📸 Program Output

![Negative Elements Output](./screenshorts/q1.png)

---

### ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array containing positive and negative numbers. |
| 02 | Traverse the array using a `for` loop. |
| 03 | Check each element with `arr[i] < 0`. |
| 04 | Print the element if it is negative. |

---

### 🧠 Concepts Used

- JavaScript Arrays
- For Loop
- If Condition
- Array Length Property
- Array Indexing
- Comparison Operator (`<`)
- Console Output

---

### 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n)` | Traverses and processes the array elements. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

### 🎯 Learning Outcome

Learned how to identify and display negative numbers from an array using a `for` loop and an `if` condition.

---

## 2. Find the Largest Element in an Array

### 📌 Problem Description

Write a JavaScript program to find and display the largest element from a given array.

### 💻 JavaScript Code

**File:** `js/q2.js`

```javascript
let arr = [10, 30, 5, 50, 20, 40, 60, 70];

let largest = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }
}

console.log(`Largest Element: ${largest}`);
```

---

### 📸 Program Output

![Largest Element Output](./screenshorts/q2.png)

---

### ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array of numbers. |
| 02 | Initialize `largest` with the first array element. |
| 03 | Traverse the array using a `for` loop. |
| 04 | If an element is greater than `largest`, update `largest`. |
| 05 | Print the final value. |

---

### 🧠 Concepts Used

- JavaScript Arrays
- For Loop
- If Condition
- Array Length Property
- Array Indexing
- Comparison Operator (`>`)
- Variable Initialization and Updating
- Template Literals

---

### 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n)` | Traverses and processes the array elements. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

### 🎯 Learning Outcome

Learned how to find the largest element in an array by comparing each element and updating a variable.

---

## 3. Find the Maximum Element in an Array

### 📌 Problem Description

Write a JavaScript program to find and display the maximum element from a given array.

### 💻 JavaScript Code

**File:** `js/q3.js`

```javascript
let arr = [10, 30, 5, 20, 50, 70, 40, 60];

let max = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}

console.log(`Maximum Element: ${max}`);
```

---

### 📸 Program Output

![Maximum Element Output](./screenshorts/q3.png)

---

### ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array of numbers. |
| 02 | Initialize `max` with the first array element. |
| 03 | Traverse the array using a `for` loop. |
| 04 | If an element is greater than `max`, update `max`. |
| 05 | Print the final value. |

---

### 🧠 Concepts Used

- JavaScript Arrays
- For Loop
- If Condition
- Array Length Property
- Array Indexing
- Comparison Operator (`>`)
- Variable Initialization and Updating
- Template Literals

---

### 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n)` | Traverses and processes the array elements. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

### 🎯 Learning Outcome

Learned how to find the maximum element in an array using a loop and comparison.

---

## 4. Find the Minimum Element in an Array

### 📌 Problem Description

Write a JavaScript program to find and display the minimum element from a given array.

### 💻 JavaScript Code

**File:** `js/q4.js`

```javascript
let arr = [10, 30, 5, 20, 50, 70, 40, 60];

let min = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
        min = arr[i];
    }
}

console.log(`Minimum Element: ${min}`);
```

---

### 📸 Program Output

![Minimum Element Output](./screenshorts/q4.png)

---

### ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array of numbers. |
| 02 | Initialize `min` with the first array element. |
| 03 | Traverse the array using a `for` loop. |
| 04 | If an element is smaller than `min`, update `min`. |
| 05 | Print the final value. |

---

### 🧠 Concepts Used

- JavaScript Arrays
- For Loop
- If Condition
- Array Length Property
- Array Indexing
- Comparison Operator (`<`)
- Variable Initialization and Updating
- Template Literals

---

### 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n)` | Traverses and processes the array elements. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

### 🎯 Learning Outcome

Learned how to find the minimum element in an array by comparing each element with the current minimum value.

---

## 5. Find Duplicate Elements in an Array

### 📌 Problem Description

Write a JavaScript program to find and display all duplicate elements from a given array.

### 💻 JavaScript Code

**File:** `js/q5.js`

```javascript
let arr = [10, 20, 30, 40, 50, 5, 5, 30, 20];

for (let i = 0; i < arr.length; i++) {

    for (let j = i + 1; j < arr.length; j++) {

        if (arr[i] === arr[j]) {
            console.log(`Duplicate Element: ${arr[i]}`);
        }
    }
}
```

---

### 📸 Program Output

![Duplicate Elements Output](./screenshorts/q5.png)

---

### ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array containing duplicate and unique values. |
| 02 | Use the outer `for` loop to select an element. |
| 03 | Use the inner `for` loop starting from `i + 1`. |
| 04 | Compare the two elements using `===`. |
| 05 | Print the element when both values are equal. |

---

### 🧠 Concepts Used

- JavaScript Arrays
- Nested For Loops
- If Condition
- Array Length Property
- Array Indexing
- Comparison Operator (`===`)
- Template Literals

---

### 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n²)` | Traverses and processes the array elements. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

### 🎯 Learning Outcome

Learned how to find duplicate values in an array by comparing elements with nested `for` loops.

---

## 6. Find the Sum of Elements in an Array

Write a JavaScript program to calculate and display the sum of all elements from a given array.

## 💻 JavaScript Code

**File:** `js/q6.js`

```javascript
let arr = [10, 20, 30, 40, 50];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
}

console.log(`Total Sum Elements: ${sum}`);
```

---

## 📸 Program Output

![Sum of Elements Output](./screenshorts/q6.png)

---

## ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array containing different numbers. |
| 02 | Initialize the `sum` variable with `0`. |
| 03 | Use a `for` loop to traverse the array. |
| 04 | Add each array element to the `sum` variable. |
| 05 | Print the total sum using `console.log()`. |

---

## 🧠 Concepts Used

- JavaScript Arrays
- For Loop
- Array Length Property
- Array Indexing
- Addition Operator (`+`)
- Variable Initialization
- Accumulator Pattern
- Template Literals

---

## 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n)` | Traverses every array element once. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

## 🎯 Learning Outcome

Learned how to calculate the sum of all elements in an array using a `for` loop and an accumulator variable.

---

---

## 7. Find First, Middle and Last Elements in an Array

Write a JavaScript program to find and display the first, middle and last elements from a given array.

## 💻 JavaScript Code

**File:** `js/q7.js`

```javascript
let arr = [10, 20, 30, 50, 60, 70];

let firstElement = arr[0];
let middleElement = arr[(arr.length) / 2];
let lastElement = arr[arr.length - 1];

console.log("First Element: ", firstElement);
console.log("Second Element: ", middleElement);
console.log("Last Element: ", lastElement);
```

---

## 📸 Program Output

![First Middle Last Elements Output](./screenshorts/q7.png)

---

## ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array containing six elements. |
| 02 | Access the first element using `arr[0]`. |
| 03 | Find the middle element using `arr[arr.length / 2]`. |
| 04 | Access the last element using `arr[arr.length - 1]`. |
| 05 | Display all three elements using `console.log()`. |

---

## 🧠 Concepts Used

- JavaScript Arrays
- Array Indexing
- Array Length Property
- Variables
- Arithmetic Operators
- Template Literals
- Console Output

---

## 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(1)` | Accesses elements directly using their indexes. |
| Space Complexity | `O(1)` | Uses a fixed number of variables. |

---

## 🎯 Learning Outcome

Learned how to access the first, middle and last elements of an array using array indexing and the `length` property.

---

---

## 8. Sum of Even Elements in an Array

Write a JavaScript program to calculate and display the sum of all even elements from a given array.

## 💻 JavaScript Code

**File:** `js/q8.js`

```javascript
let arr = [10, 11, 21, 20, 30, 35];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        sum = sum + arr[i];
    }
}

console.log(`Sum of Elements for even indexes: ${sum}`);
```

---

## 📸 Program Output

![Sum of Even Elements Output](./screenshorts/q8.png)

---

## ⚙️ Working Logic

| Step | Description |
|:---:|---|
| 01 | Declare an array containing even and odd numbers. |
| 02 | Initialize the `sum` variable with `0`. |
| 03 | Use a `for` loop to traverse the array. |
| 04 | Check each element using `arr[i] % 2 === 0`. |
| 05 | If the element is even, add it to the `sum` variable. |
| 06 | Print the total sum using `console.log()`. |

---

## 🧠 Concepts Used

- JavaScript Arrays
- For Loop
- If Condition
- Array Length Property
- Array Indexing
- Modulus Operator (`%`)
- Addition Operator (`+`)
- Accumulator Pattern
- Template Literals

---

## 📊 Complexity Analysis

| Complexity | Result | Explanation |
|:---|:---:|---|
| Time Complexity | `O(n)` | Traverses every array element once. |
| Space Complexity | `O(1)` | Uses constant extra space. |

---

## 🎯 Learning Outcome

Learned how to identify even numbers in an array using the modulus operator and calculate their total sum using a `for` loop.

---
## Explanation VIdeo Link
---

https://drive.google.com/file/d/11L049sRGkCz71gWlBLDLX1a_v1Ar6R5z/view?usp=sharing

---

## 🧠 Concepts Practiced

- JavaScript Arrays and Array Indexing
- `for` loops and nested `for` loops
- `if` conditions
- Array `length` property
- Comparison operators (`<`, `>`, `===`)
- Variable initialization and updating
- Template literals
- Accumulator pattern
- Modulus operator (`%`)

## 👨‍💻 About Me

**Rajan Kumar Tiwari**

Frontend Developer | Aspiring Full Stack Developer

I am a passionate developer currently learning and practicing web development. I enjoy solving programming problems and improving my problem-solving skills through daily coding practice.

## 🌐 Connect With Me

- **GitHub:** [@Heytiwari](https://github.com/Heytiwari)
- **LinkedIn:** [Rajan Kumar Tiwari](https://www.linkedin.com/in/rajan-kumar-tiwari-740644349/)

---

> "Every expert was once a beginner. Keep coding and never give up!"

⭐ **Happy Coding!** 💙

**Created with ❤️ by Rajan Kumar Tiwari**

---
