const scoreState = {
  player: 0,
  opponent: 0
};

const choices = ["rock", "paper", "scissors"];

const playerScoreElement = document.getElementById("player-score");
const opponentScoreElement = document.getElementById("opponent-score");
const statusElement = document.getElementById("status");
const choiceButtons = document.querySelectorAll(".choice-button");
const resetButton = document.getElementById("reset-button");

function renderScores() {
  playerScoreElement.textContent = scoreState.player;
  opponentScoreElement.textContent = scoreState.opponent;
}

function clearSelection() {
  choiceButtons.forEach(function (button) {
    button.classList.remove("is-selected");
  });
}

function getOpponentChoice() {
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

function playerWins(player, opponent) {
  return (
    (player === "rock" && opponent === "scissors") ||
    (player === "paper" && opponent === "rock") ||
    (player === "scissors" && opponent === "paper")
  );
}

function playRound(button) {
  const player = button.dataset.choice;
  const opponent = getOpponentChoice();
  let result;

  clearSelection();
  button.classList.add("is-selected");

  if (player === opponent) {
    result = "It's a tie!";
  } else if (playerWins(player, opponent)) {
    scoreState.player++;
    result = "You win!";
  } else {
    scoreState.opponent++;
    result = "You lose!";
  }

  renderScores();
  statusElement.textContent = `You chose ${player}, opponent chose ${opponent}. ${result}`;
}

function resetGame() {
  scoreState.player = 0;
  scoreState.opponent = 0;
  renderScores();
  clearSelection();
  statusElement.textContent = "";
}

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    playRound(button);
  });
});

resetButton.addEventListener("click", resetGame);

renderScores();
