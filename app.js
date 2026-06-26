// 🌍 Große Länder-Datenbank für das Flaggen-Quiz
const countryDatabase = [
    {
        countryName: "Deutschland",
        flagImageUrl: "https://flagcdn.com/w320/de.png",
        funFact: "Es gibt in Deutschland keine Strafe für den Versuch, aus dem Gefängnis auszubrechen, weil das Streben nach Freiheit ein menschlicher Instinkt ist."
    },
    {
        countryName: "Schweiz",
        flagImageUrl: "https://flagcdn.com/w320/ch.png",
        funFact: "Die Flagge der Schweiz ist quadratisch – das ist neben der des Vatikans die einzige quadratische Nationalflagge der Welt."
    },
    {
        countryName: "Österreich",
        flagImageUrl: "https://flagcdn.com/w320/at.png",
        funFact: "Die österreichische Flagge gehört zu den ältesten Nationalflaggen der Welt."
    },
    {
        countryName: "Frankreich",
        flagImageUrl: "https://flagcdn.com/w320/fr.png",
        funFact: "In Frankreich kann man unter ganz bestimmten Bedingungen und mit Erlaubnis des Präsidenten eine verstorbene Person heiraten."
    },
    {
        countryName: "Italien",
        flagImageUrl: "https://flagcdn.com/w320/it.png",
        funFact: "Die drei Farben der Flagge stehen traditionell für Hoffnung (Grün), Glauben (Weiß) und Nächstenliebe (Rot)."
    },
    {
        countryName: "Spanien",
        flagImageUrl: "https://flagcdn.com/w320/es.png",
        funFact: "Die spanische Nationalhymne hat keinen offiziellen Text, man summt sie einfach mit."
    },
    {
        countryName: "USA",
        flagImageUrl: "https://flagcdn.com/w320/us.png",
        funFact: "Die aktuelle Flagge mit 50 Sternen wurde 1958 von einem 17-jährigen Schüler für ein Schulprojekt entworfen. Er bekam dafür die Note 2 (B-)."
    },
    {
        countryName: "Japan",
        flagImageUrl: "https://flagcdn.com/w320/jp.png",
        funFact: "In Japan gibt es über 5 Millionen Verkaufsautomaten, an denen man fast alles kaufen kann."
    },
    {
        countryName: "Nepal",
        flagImageUrl: "https://flagcdn.com/w320/np.png",
        funFact: "Nepal besitzt die einzige Nationalflagge der Welt, die nicht viereckig ist."
    },
    {
        countryName: "Kanada",
        flagImageUrl: "https://flagcdn.com/w320/ca.png",
        funFact: "Kanada hat mehr Seen als alle anderen Länder der Erde zusammen."
    },
    {
        countryName: "Brasilien",
        flagImageUrl: "https://flagcdn.com/w320/br.png",
        funFact: "Brasilien grenzt an fast jedes Land in Südamerika – außer an Ecuador und Chile."
    },
    {
        countryName: "Australien",
        flagImageUrl: "https://flagcdn.com/w320/au.png",
        funFact: "Australien ist der einzige Kontinent der Erde, der komplett von nur einem Staat eingenommen wird."
    },
    {
        countryName: "Island",
        flagImageUrl: "https://flagcdn.com/w320/is.png",
        funFact: "In Island gibt es keine Stechmücken (Moskitos), da das Klima dort zu unberechenbar für sie ist."
    }
];

let currentCountry = null;
let score = 0;

// DOM-Elemente holen
const flagImage = document.getElementById("flag-image");
const userAnswerInput = document.getElementById("user-answer");
const submitBtn = document.getElementById("submit-btn");
const resultSection = document.getElementById("result-section");
const feedbackText = document.getElementById("feedback-text");
const funFactText = document.getElementById("fun-fact-text");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");

// Hilfsfunktion: Levenshtein-Distanz für Tippfehler-Toleranz
function getLevenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    return matrix[b.length][a.length];
}

// Prüft die Antwort (Erlaubt kleine Tippfehler)
function checkAnswer(userInput, correctName) {
    const cleanInput = userInput.trim().toLowerCase();
    const cleanCorrect = correctName.trim().toLowerCase();

    if (cleanInput === cleanCorrect) return true;

    const distance = getLevenshteinDistance(cleanInput, cleanCorrect);
    const allowedErrors = cleanCorrect.length > 5 ? 2 : 1;
    
    return distance <= allowedErrors;
}

// Neue Runde starten
function nextRound() {
    if (resultSection) resultSection.classList.add("hidden");
    if (submitBtn) submitBtn.disabled = false;
    if (userAnswerInput) {
        userAnswerInput.disabled = false;
        userAnswerInput.value = "";
        userAnswerInput.focus();
    }

    // Zufälliges Land wählen
    const randomIndex = Math.floor(Math.random() * countryDatabase.length);
    currentCountry = countryDatabase[randomIndex];

    // Ansicht aktualisieren
    if (flagImage) flagImage.src = currentCountry.flagImageUrl;
}

// Auswertung abschicken
function evaluateRound() {
    if (!userAnswerInput || !userAnswerInput.value) return;

    submitBtn.disabled = true;
    userAnswerInput.disabled = true;

    const isCorrect = checkAnswer(userAnswerInput.value, currentCountry.countryName);

    if (isCorrect) {
        score++;
        if (scoreDisplay) scoreDisplay.textContent = score;
        feedbackText.textContent = "🎉 Richtig!";
        feedbackText.className = "correct";
    } else {
        feedbackText.textContent = `❌ Leider falsch! Das ist die Flagge von ${currentCountry.countryName}.`;
        feedbackText.className = "wrong";
    }

    // Funfact anzeigen
    if (funFactText) funFactText.textContent = currentCountry.funFact;
    if (resultSection) resultSection.classList.remove("hidden");
}

// Event Listener einrichten
if (submitBtn) submitBtn.addEventListener("click", evaluateRound);
if (userAnswerInput) {
    userAnswerInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") evaluateRound();
    });
}
if (nextBtn) nextBtn.addEventListener("click", nextRound);

// Spiel starten, sobald die Seite geladen ist
window.addEventListener("DOMContentLoaded", nextRound);

// --- PWA Service Worker Registrierung ---
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(reg => console.log("Service Worker registriert!", reg))
            .catch(err => console.error("Service Worker Fehler:", err));
    });
}