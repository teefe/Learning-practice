//Challenge 1
const student = {
    name: "Sarah",
    age: 22,
    course: "Software Engineering"
};
const{name,age,course} = student;
console.log(name);

//Challenge 2
const scores = [80,90,75]
const [score1, score2, score3] = scores;
console.log(score1);
//Challenge 3
const frontend = ["HTML","CSS","JavaScript"];
const backend = ["Node.js","Express"];
const techStack = ["HTML","CSS","JavaScript",...backend];
console.log(techStack);

//Challenge 4
const calculateTotal = (...prices) => {
    let sum = 0;
    for(const price of prices){
        sum = sum + price
    }
    return sum;
};
console.log(calculateTotal(1000,2000,5000));

//Challenge 5
const student2 = {
    name: "David",
    score:70
};

const studentcopy = {
    ...student2,
    score:85
};
console.log(studentcopy);

// STUDY PRACTICE
const employee = {
    name2: "Sarah",
    position:"Software Engineering",
    salary:4500000,
    address:{
        city:"Kampala",
        country:"Uganda"
    }
};

const {
    name2,
    position,
    salary,
    address: {city, country}
} = employee;

console.log(`${name} is a ${position} working in ${city} ${country}`);

//REST PARAMETERS IN ARRAYS
const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js"
];
const [firstTchnology,secondTechnology,...remaining] = technologies;
console.log(firstTchnology);
console.log(secondTechnology);
console.log(...remaining);

const student3 = {
    name: "David",
address: {
        city: "Kampala"
    }
};
const copy = {
    ...student3
};
console.log(copy);
console.log(student3);




