const scoreDisplay = document.getElementById("score-display");
const gameContainer = document.getElementById("game-container");

const showScore = document.getElementById("show-score");
const boxContainer = document.getElementById("box-container");

const hardScoreDisplay = document.getElementById("hard-score");
const hardContainer = document.getElementById("hard-container");

//  Colors
const easyColors = ["red", "green", "blue", "orange"];
const mediumColors = [
  "pink", "purple", "lightblue", "yellowgreen",
  "gray", "skyblue", "orange", "brown"
];
const hardColors = [
  "teal", "navy", "maroon", "olive",
  "gold", "silver", "coral", "lime",
  "indigo", "cyan", "violet", "chocolate"
];

//  Scores
let easyScore = 0;
let mediumScore = 0;
let hardScore = 0;

// 🔹 Function to create a box
function createBox(color, container, className, colorsArray, scoreUpdater) {
  const box = document.createElement("div");
  box.classList.add(className);
  box.style.backgroundColor = color;

  // Event listener on box
  box.addEventListener("click", () => checkBox(color, colorsArray, scoreUpdater));
console.log(color,"color");
console.log(colorsArray,"colorsArray");
console.log(scoreUpdater,"scoreUpdater");

  container.appendChild(box);
}

// 🔹 Function to check color match
function checkBox(clickedColor, colorsArray, scoreUpdater) {
  const randomColor = colorsArray[Math.floor(Math.random() * colorsArray.length)];

  if (clickedColor === randomColor) {
    scoreUpdater(true); // win
  } else {
    scoreUpdater(false, randomColor); // lose
  }
}

function updateEasyScore(win, randomColor) {
  if (win) {
    easyScore++;
    scoreDisplay.textContent = `Score: ${easyScore}`;
    alert("🎉 Correct! You matched the color!");
  } else {
    alert(`❌ Wrong! The correct color was ${randomColor}`);
  }
}

function updateMediumScore(win, randomColor) {
  if (win) {
    mediumScore++;
    showScore.textContent = `Score: ${mediumScore}`;
    alert("🎉 You win this round!");
  } else {
    alert(`❌ You lose! The color was ${randomColor}`);
  }
}

function updateHardScore(win, randomColor) {
  if (win) {
    hardScore++;
    hardScoreDisplay.textContent = `Score: ${hardScore}`;
    alert("🔥 Great job! You matched the hard color!");
  } else {
    alert(`❌ Tough luck! The correct color was ${randomColor}`);
  }
}

easyColors.forEach(color =>
  createBox(color, gameContainer, "box-color", easyColors, updateEasyScore)
);

mediumColors.forEach(color =>
  createBox(color, boxContainer, "reserve-box", mediumColors, updateMediumScore)
);

hardColors.forEach(color =>
  createBox(color, hardContainer, "hard-box", hardColors, updateHardScore)
);

