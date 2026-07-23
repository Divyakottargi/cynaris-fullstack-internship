// ==========================================
// Week 2 - Day 3
// JavaScript Fundamentals
// ==========================================

console.log("===== Week 2 - Day 3 =====");


// ==========================================
// 1. Arrow Function
// ==========================================

const greet = name => `Hello ${name}`;

console.log(greet("Divyashree"));


// ==========================================
// 2. Default Parameters
// ==========================================

const welcome = (name="Guest") => `Welcome ${name}`;

console.log(welcome());
console.log(welcome("Keerthi"));


// ==========================================
// 3. Addition
// ==========================================

const add = (a,b)=>a+b;

console.log(add(10,20));


// ==========================================
// 4. Multiplication
// ==========================================

const multiply=(a,b)=>a*b;

console.log(multiply(5,4));


// ==========================================
// 5. Square
// ==========================================

const square=num=>num*num;

console.log(square(6));


// ==========================================
// 6. Rest Operator
// ==========================================

const totalMarks=(...marks)=>{

let total=0;

marks.forEach(mark=>{

total+=mark;

});

return total;

};

console.log(totalMarks(70,80,90,100));


// ==========================================
// 7. Spread Operator
// ==========================================

const frontend=["HTML","CSS"];

const backend=["JavaScript","NodeJS"];

const fullstack=[...frontend,...backend];

console.log(fullstack);


// ==========================================
// 8. Array Functions
// ==========================================

const numbers=[1,2,3,4,5];

console.log(numbers.map(n=>n*2));

console.log(numbers.filter(n=>n>2));

console.log(numbers.reduce((sum,n)=>sum+n,0));


// ==========================================
// 9. Promise
// ==========================================

const internship=new Promise((resolve,reject)=>{

let completed=true;

if(completed){

resolve("Internship Task Completed");

}

else{

reject("Task Failed");

}

});

internship
.then(result=>console.log(result))
.catch(error=>console.log(error));


// ==========================================
// 10. Async Await + Fetch API
// ==========================================

async function getUsers(){

try{

const response=await fetch("https://jsonplaceholder.typicode.com/users");

const data=await response.json();

console.log("Users");

data.forEach(user=>{

console.log(user.name);

});

}

catch(error){

console.log("Error:",error);

}

}

getUsers();