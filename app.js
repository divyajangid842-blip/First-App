let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-btn");
let newBtn = document.getElementById("new-btn");
let winnerScreen = document.getElementById("winner-screen");
let winnerText = document.getElementById("winner-text");
let winSound = document.getElementById("win-sound");

let turnO = true;

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Game logic
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.textContent !== "") return; 

    box.textContent = turnO ? "O" : "X";
    turnO = !turnO;

    checkWinner();
  });
});

// Winner check
function checkWinner() {
  for (let pattern of winPatterns) {
    let p1 = boxes[pattern[0]].textContent;
    let p2 = boxes[pattern[1]].textContent;
    let p3 = boxes[pattern[2]].textContent;

    if (p1 && p1 === p2 && p2 === p3) {
      showWinner(p1);
      return;
    }
  }

  // Draw check
  if ([...boxes].every(box => box.textContent !== "")) {
    showWinner("It's a Draw!");
  }
}

function showWinner(player) {
  if (player === "X" || player === "O") {
    winnerText.textContent = `${player} Wins!`;
    winSound.play();
  } else {
    winnerText.textContent = player;
  }

  winnerScreen.classList.remove("hide");
}

// Reset & New Game
function resetGame() {
  boxes.forEach(box => box.textContent = "");
  turnO = true;
  winnerScreen.classList.add("hide");
}

resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame);
