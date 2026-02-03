let userInput = document.querySelector(".guess");
let remarks = document.querySelector(".message");
let result = document.querySelector(".number");
let body = document.getElementById("body");
let right = document.querySelector(".right");
let score = document.querySelector(".score");
let highscore = document.querySelector(".highscore");
let againBtn = document.querySelector(".again");
let x = 0;
let scoreCount = 20;
let highscoreCount = 0;

const generateRandomNumber = () => {
  x = Math.round(Math.random() * 20);
  console.log(x);
};

const checkGuess = () => {
  console.log(Number(userInput.value));
  if (Number(userInput.value) == x) {
    remarks.innerHTML = "You guessed it right!";
    result.innerHTML = x;
    right.style.color = "#000";
    body.style.backgroundColor = "#6CA651";
    if (scoreCount >= highscoreCount) {
      highscoreCount = scoreCount;
      highscore.innerHTML = highscoreCount;
    }
  } else if (Number(userInput.value) > x) {
    remarks.innerHTML = "Your guess is too high!";
    --scoreCount;
    score.innerHTML = scoreCount;
  } else {
    remarks.innerHTML = "Your guess is too low!";
    --scoreCount;
    score.innerHTML = scoreCount;
    if (Number(userInput.value) < 1) {
      remarks.innerHTML = "Number must be higher than 0!";
    }
  }
};

const resetGame = () => {
  scoreCount = 20;
  score.innerHTML = scoreCount;
  remarks.innerHTML = "Start guessing...";
  body.style.backgroundColor = "#222";
  result.innerHTML = "?";
  right.style.color = "#eee";
  userInput.value = "";
  generateRandomNumber();
};
