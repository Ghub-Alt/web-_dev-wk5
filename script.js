// ==========================
// Part 1: Variable Declarations and Conditionals
// ==========================

let userName = "Alice";
let age = 25;

if (age >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

// ==========================
// Part 2: Custom Functions
// ==========================

// Function 1: Greet user
function greetUser(name) {
  return `Hello, ${name}!`;
}

// Function 2: Calculate square of a number
function squareNumber(num) {
  return num * num;
}

// ==========================
// Part 3: Loop Examples
// ==========================

// Loop 1: Print numbers 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(`Number: ${i}`);
}

// Loop 2: Loop through array
let fruits = ["Apple", "Banana", "Cherry"];
fruits.forEach(fruit => {
  console.log(`Fruit: ${fruit}`);
});

// ==========================
// Part 4: DOM Interactions
// ==========================

// DOM Interaction 1: Change text content
document.getElementById("main-title").textContent = "Welcome to JavaScript Basics";

// DOM Interaction 2: Event listener for greeting
document.getElementById("greet-btn").addEventListener("click", () => {
  let message = greetUser(userName);
  document.getElementById("output").textContent = message;
});

// DOM Interaction 3: Event listener for calculation
document.getElementById("calculate-btn").addEventListener("click", () => {
  let result = squareNumber(4);
  document.getElementById("output").textContent = `4 squared is ${result}`;
});
