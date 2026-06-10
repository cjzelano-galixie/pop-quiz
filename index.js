// Need score variable to keep count of correct answers - DONE!
// Need 3 multiple choice questions - DONE!
// Each question should have 2 choices (at least) - DONE!
// Validate input ---> number? - DONE!
// update score for correct answer - DONE!
// score result score/# of questions - DONE!

let score = 0;

const username = prompt("Provide your First and Last Name");
alert(`Good Luck, ${username}!`);

const questionOne =
  prompt(`Fullstack Academy was founded in 2012 by Nimit Maru and David Yang. Before launching the school, what notable startup accelerator did they go through to develop the idea?
[1] Y Combinator
[2] Techstars
[3] 500 Global
`);

const answerOne = Number(questionOne);
if (Number.isNaN(answerOne)) {
  alert("You must enter a number.");
} else if (answerOne < 1 || answerOne > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  const correctAnsOne = 1;

  if (answerOne === correctAnsOne) {
    score++;
  } else {
    score;
  }
}

const questionTwo =
  prompt(`In 2016, Fullstack Academy launched an immersive coding program dedicated to women and non-binary individuals. Who was this program named after?
[1] Ada Lovelace 
[2] Katherine Johnson
[3] Grace Hopper
`);

const answerTwo = Number(questionTwo);
if (Number.isNaN(answerTwo)) {
  alert("You must enter a number.");
} else if (answerTwo < 1 || answerTwo > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  const correctAnsTwo = 3;

  if (answerTwo === correctAnsTwo) {
    score++;
  } else {
    score;
  }
}

const questionThree =
  prompt(`From its earliest days, Fullstack Academy was known for being one of the first major bootcamps to teach a "JavaScript-only" full stack. What database did they traditionally pair with Express and React to complete their main stack?
[1] MongoDB
[2] PostgreSQL
[3] MySQL
`);

const answerThree = Number(questionThree);
if (Number.isNaN(answerThree)) {
  alert("You must enter a number.");
} else if (answerThree < 1 || answerThree > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  const correctAnsThree = 2;

  if (answerThree === correctAnsThree) {
    score++;
  } else {
    score;
  }
}

if (score === 0) {
  alert(`You received a ${score}. It might be time to study a bit harder.`);
} else if (score <= 2) {
  alert(`There was an attempt. Your score is ${score} out of 3`);
} else {
  alert(
    `Wow, you did it. You answered all questions correctly! Your score is ${score} out of 3`,
  );
}
