const rust = document.querySelector("#rust");
const javascript = document.querySelector("#javascript");
const c = document.querySelector("#c");
const username = document.querySelector(".username");
const inputName = document.querySelector("#name");
const selectProfil = document.querySelector("#profil");
const form = document.querySelector("form");
const victorySound = new Audio("./assets/audio/victory.mp3");
const defeatSound = new Audio("./assets/audio/defeat.mp3");
let gameOver = false;
let scorePlayer = 0;
let scoreIa = 0;

function showProfil(name, profil) {
  username.innerHTML = `<img src="./assets/img/${profil}.svg"> ${name}`;
}

inputName.value = localStorage.getItem("playerName") || "";
selectProfil.value = localStorage.getItem("pictureProfile") || "profil1";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  localStorage.setItem("playerName", inputName.value);
  localStorage.setItem("pictureProfile", selectProfil.value);

  showProfil(inputName.value, selectProfil.value);

  document.querySelector(".welcome").classList.remove("active");
  document.querySelector(".game").classList.add("active");
});

rust.onclick = () => play("rust");
javascript.onclick = () => play("javascript");
c.onclick = () => play("c");

// Fonction qui permet de jouer
function play(player) {
  if (gameOver) return;

  const ia = ["rust", "javascript", "c"][Math.floor(Math.random() * 3)];
  const score = document.querySelector(".score-value");

  document.querySelectorAll(".results p").forEach((result) => {
    result.classList.remove("active");
  });

  if (player === ia) {
    document.querySelector(".draw").classList.add("active");
    document.querySelector(".ia-result").textContent = `L'IA à choisit ${ia}`;
  } else if (
    (player === "rust" && ia === "c") ||
    (player === "javascript" && ia === "rust") ||
    (player === "c" && ia === "javascript")
  ) {
    scorePlayer++;
    document.querySelector(".victory").classList.add("active");
    document.querySelector(".ia-result").textContent = `L'IA à choisit ${ia}`;
  } else {
    scoreIa++;
    document.querySelector(".loose").classList.add("active");
    document.querySelector(".ia-result").textContent = `L'IA à choisit ${ia}`;
  }

  score.textContent = `${scorePlayer} - ${scoreIa}`;

  // Si le score est supérieur a 10 (condition)
  if (scorePlayer === 10) {
    gameOver = true;
    document.querySelector(".game").classList.remove("active");
    document.querySelector(".victoire").classList.add("active");
    victorySound.currentTime = 0;
    victorySound.play().catch((err) => {
      console.error("Erreur de lecture audio :", err);
    });
  } else if (scoreIa === 10) {
    gameOver = true;
    document.querySelector(".game").classList.remove("active");
    document.querySelector(".defaite").classList.add("active");
    defeatSound.currentTime = 0;
    defeatSound.play().catch((err) => {
      console.error("Erreur de lecture audio :", err);
    });
  }
}
