let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#userscore");
const compScorePara = document.querySelector("#computerscore");

// Generate computer choice
function genCompChoice() {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return options[randomIndex];
}

// Draw game
function drawGame() {
  msg.innerText = "Game Draw 🤝";
  msg.style.backgroundColor = "#ffd166";
  msg.style.color = "black";
}

// Show winner
function showWinner(userWin, userChoice, compChoice) {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
    msg.style.color = "white";
  } else {
    computerScore++;
    compScorePara.innerText = computerScore;
    msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
    msg.style.color = "white";
  }
}

// Main game logic
function playGame(userChoice) {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
    return;
  }

  let userWin = true;

  if (userChoice === "rock" && compChoice === "paper") userWin = false;
  if (userChoice === "paper" && compChoice === "scissors") userWin = false;
  if (userChoice === "scissors" && compChoice === "rock") userWin = false;

  showWinner(userWin, userChoice, compChoice);
}

// Click events
choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const userChoice = choice.id;
    playGame(userChoice);
  });
});
