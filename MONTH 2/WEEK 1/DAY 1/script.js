// THIS IS RANDOM PRACTICE CODE
function calculateTotal(Price,quantity){
    return Price * quantity;
}
console.log(calculateTotal(500,40));

const scores = [45,78,90,62,35];
console.log('highest')
let highestscore = scores[0];
for (const score in scores)
    if (scores[score] > highestscore)
        highestscore = scores[score];
console.log(highestscore);

console.log('lowest')
let lowestscore = scores[0];
for (const score in scores)
    if (scores[score] < lowestscore)
        lowestscore = scores[score];

console.log(lowestscore);

console.log('average')
let total = 0;
for (const score in scores)
    total = total + scores[score];
console.log(total/scores.length);

const student = {
    name: "David",
    age: 21,
    course: "software engineering",
    score: 82
};
console.log(student.name);
console.log(student.course);
console.log(student.score);

const name1 = "Sarah";
const course = "Software Engineering"; 
const score = 87;

const report = `
    Student: ${name1}
    Course: ${course}
    Score: ${score}
  `;
console.log(report);

const product = "Laptop";
const price = 2500000;
const quantity = 2;

const pricequote = `
    Product: ${product}
    Price: ${price} UGX
    Quantity: ${quantity}
    Total: ${price * quantity} UGX
    `;
console.log(pricequote);

//ARROWS FUNCTIONS 
const add = (a,b) => a+b; 
console.log(add(5,5));
const subtruct = (a,b) => a-b;
console.log(subtruct(30,15));

//DESTRUCTURING

const student1 = {
    name2: "Michael",
    age2: 23,
    course2: "Software engineering",
    score2: 88
}
const {name2,course2,score2} = student1;
console.log(`my name is ${name2}, doing a ${course2} and my score is ${score2} `);
const student2 = {
    ...student1,
    status: "wali"
};
console.log(student2);

function listThen(...numbers){
    return numbers;
}
console.log(listThen(10,20,30,40,50));