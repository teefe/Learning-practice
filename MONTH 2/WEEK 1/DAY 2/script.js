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
