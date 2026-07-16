// ==========================================
// Week 1 - Day 3
// JavaScript ES6+ Basics
// Cynaris Solutions Internship
// ==========================================

console.log("===== JavaScript ES6+ Basics =====");

// ==========================================
// 1. ES5 vs ES6 Example
// ==========================================

// ES5
var oldName = "Divyashree";

function greetES5(name) {
    return "Welcome " + name;
}

console.log(greetES5(oldName));

// ES6
const newName = "Divyashree";

const greetES6 = (name) => {
    return `Welcome ${name}`;
};

console.log(greetES6(newName));


// ==========================================
// 2. var, let, const
// ==========================================

console.log("----- var, let, const -----");

var language = "Java";
language = "Python";
console.log(language);

let age = 22;
age = 23;
console.log(age);

const college = "BNMIT";
console.log(college);


// ==========================================
// 3. Arrow Functions
// ==========================================

console.log("----- Arrow Functions -----");

const add = (a, b) => a + b;
console.log("Addition:", add(10, 20));

const multiply = (a, b) => a * b;
console.log("Multiplication:", multiply(5, 4));

const square = num => num * num;
console.log("Square:", square(6));

const welcome = () => {
    console.log("Welcome to Cynaris Internship!");
};

welcome();


// ==========================================
// 4. Array Destructuring
// ==========================================

console.log("----- Array Destructuring -----");

const fruits = ["Apple", "Mango", "Banana"];

const [fruit1, fruit2, fruit3] = fruits;

console.log(fruit1);
console.log(fruit2);
console.log(fruit3);


// ==========================================
// 5. Object Destructuring
// ==========================================

console.log("----- Object Destructuring -----");

const student = {
    name: "Divyashree",
    age: 22,
    college: "BNMIT"
};

const { name, age: studentAge, college: studentCollege } = student;

console.log(name);
console.log(studentAge);
console.log(studentCollege);


// ==========================================
// 6. map()
// ==========================================

console.log("----- map() -----");

const numbers = [1,2,3,4,5];

const doubledNumbers = numbers.map(num => num * 2);

console.log("Original:", numbers);
console.log("Doubled:", doubledNumbers);


// ==========================================
// 7. filter()
// ==========================================

console.log("----- filter() -----");

const marks = [35,60,75,20,90,55];

const passedStudents = marks.filter(mark => mark >= 50);

console.log("Marks:", marks);
console.log("Passed:", passedStudents);


// ==========================================
// 8. reduce()
// ==========================================

console.log("----- reduce() -----");

const prices = [100,200,300,400];

const totalPrice = prices.reduce((total, price) => total + price, 0);

console.log("Prices:", prices);
console.log("Total:", totalPrice);


// ==========================================
// 9. Event Listener
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("btn");
    const message = document.getElementById("message");

    button.addEventListener("click", () => {

        message.textContent = "🎉 Congratulations! JavaScript Event Listener is working.";

        alert("Button Clicked Successfully!");

        console.log("Button Click Event Triggered");

    });

});