//alert("wewwe");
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
    
};