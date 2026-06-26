// Wortschatz-Datenbank für das Spiel
const wordPool = ["Apfel", "Zahnbürste", "Fußball", "Flugzeug", "Kaffee", "Smartphone", "Pizza", "Gitarre", "Hund", "Kino"];

let totalPlayers = 4;
let currentPlayerIndex = 0;
let secretWord = "";
let imposterIndex = -1;
let isCardRevealed = false;

// DOM Elemente
const screenSetup = document.getElementById("screen-setup");
const screenGame = document.getElementById("screen-game");
const screenDiscussion = document.getElementById("screen-discussion");

const playerCountInput = document.getElementById("player-count");
const gameCard = document.getElementById("game-card");
const secretWordDisplay = document.getElementById("secret-word-display");
const nextPlayerBtn = document.getElementById("next-player-btn");
const currentTxt = document.getElementById("current-player-num");
const totalTxt = document.getElementById("total-players-num");

const resolutionBox = document.getElementById("resolution-box");
const resWord = document.getElementById("res-word");
const resImposter = document.getElementById("res-imposter");
const revealBtn = document.getElementById("reveal-btn");
const newRoundBtn = document.getElementById("new-round-btn");

// SPIEL STARTEN (Testfall 1)
document.getElementById("start-game-btn").addEventListener("click", () => {
    totalPlayers = parseInt(playerCountInput.value) || 4;
    currentPlayerIndex = 0;
    isCardRevealed = false;

    // Rollen & Wort bestimmen
    secretWord = wordPool[Math.floor(Math.random() * wordPool.length)];
    imposterIndex = Math.floor(Math.random() * totalPlayers); // z.B. Spieler 0 bis 3

    // Screen wechseln
    screenSetup.classList.add("hidden");
    screenGame.classList.remove("hidden");
    updateGameplayScreen();
});

function updateGameplayScreen() {
    currentTxt.textContent = currentPlayerIndex + 1;
    totalTxt.textContent = totalPlayers;
    
    // Karte zurücksetzen
    isCardRevealed = false;
    gameCard.classList.remove("card-revealed");
    nextPlayerBtn.classList.add("hidden");
}

// KARTE ANTEPPEN (Testfall 2)
gameCard.addEventListener("click", () => {
    if (isCardRevealed) return; // Nur einmal pro Spieler umdrehbar

    isCardRevealed = true;
    gameCard.classList.add("card-revealed");

    // Prüfen, ob dieser Spieler der Imposter ist
    if (currentPlayerIndex === imposterIndex) {
        secretWordDisplay.textContent = "Du bist der IMPOSTER! (Tu so, als wüsstest du das Wort)";
        secretWordDisplay.style.color = "#e74c3c";
    } else {
        secretWordDisplay.textContent = secretWord;
        secretWordDisplay.style.color = "#2ecc71";
    }

    nextPlayerBtn.classList.remove("hidden");
});

// GERÄT WEITERGEBEN (Testfall 3 & 4)
nextPlayerBtn.addEventListener("click", () => {
    currentPlayerIndex++;

    if (currentPlayerIndex < totalPlayers) {
        // Nächster Spieler ist an der Reihe
        updateGameplayScreen();
    } else {
        // Letzte Person war da -> Diskussionsbildschirm (Testfall 4)
        screenGame.classList.add("hidden");
        screenDiscussion.classList.remove("hidden");
        resolutionBox.classList.add("hidden");
        revealBtn.classList.remove("hidden");
        newRoundBtn.classList.add("hidden");
    }
});

// AUFLÖSEN (Testfall 5)
revealBtn.addEventListener("click", () => {
    resWord.textContent = secretWord;
    resImposter.textContent = `Spieler ${imposterIndex + 1}`;
    
    resolutionBox.classList.remove("hidden");
    revealBtn.classList.add("hidden");
    newRoundBtn.classList.remove("hidden");
});

// NEUE RUNDE (Testfall 6)
newRoundBtn.addEventListener("click", () => {
    screenDiscussion.classList.add("hidden");
    screenSetup.classList.remove("hidden");
});


// --- PWA SERVICE WORKER REGISTRIERUNG ---
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(reg => console.log("PWA Service Worker ist bereit!", reg))
            .catch(err => console.error("Service Worker Fehler:", err));
    });
}