// 🌍 Große Länder-Datenbank für das Flaggen-Quiz (100 Länder)
const countryDatabase = [
    { countryName: "Deutschland", flagImageUrl: "https://flagcdn.com/w320/de.png", funFact: "Es gibt in Deutschland keine Strafe für den Ausbrechversuch aus dem Gefängnis, da das Streben nach Freiheit als menschlicher Instinkt gilt." },
    { countryName: "Schweiz", flagImageUrl: "https://flagcdn.com/w320/ch.png", funFact: "Die Flagge der Schweiz ist quadratisch – neben der des Vatikans die einzige quadratische Nationalflagge der Welt." },
    { countryName: "Österreich", flagImageUrl: "https://flagcdn.com/w320/at.png", funFact: "Die österreichische Flagge gehört zu den ältesten Nationalflaggen der Welt." },
    { countryName: "Frankreich", flagImageUrl: "https://flagcdn.com/w320/fr.png", funFact: "In Frankreich kann man unter ganz bestimmten Bedingungen mit Erlaubnis des Präsidenten eine verstorbene Person heiraten." },
    { countryName: "Italien", flagImageUrl: "https://flagcdn.com/w320/it.png", funFact: "Italien hat zwei unabhängige Kleinstaaten mitten in seinem Staatsgebiet: San Marino und den Vatikan." },
    { countryName: "Spanien", flagImageUrl: "https://flagcdn.com/w320/es.png", funFact: "Die spanische Nationalhymne hat keinen offiziellen Text, man summt sie einfach nur mit." },
    { countryName: "USA", flagImageUrl: "https://flagcdn.com/w320/us.png", funFact: "Die aktuelle Flagge mit 50 Sternen wurde 1958 von einem 17-jährigen Schüler für ein Schulprojekt entworfen. Er bekam dafür eine 2 (B-)." },
    { countryName: "Japan", flagImageUrl: "https://flagcdn.com/w320/jp.png", funFact: "In Japan gibt es über 5 Millionen Verkaufsautomaten, an denen man fast alles kaufen kann." },
    { countryName: "Nepal", flagImageUrl: "https://flagcdn.com/w320/np.png", funFact: "Nepal besitzt die einzige Nationalflagge der Welt, die nicht viereckig ist, sondern aus zwei übereinanderliegenden Dreiecken besteht." },
    { countryName: "Kanada", flagImageUrl: "https://flagcdn.com/w320/ca.png", funFact: "Kanada hat mehr Seen als alle anderen Länder der Erde zusammen." },
    { countryName: "Brasilien", flagImageUrl: "https://flagcdn.com/w320/br.png", funFact: "Brasilien grenzt an fast jedes Land in Südamerika – außer an Ecuador und Chile." },
    { countryName: "Australien", flagImageUrl: "https://flagcdn.com/w320/au.png", funFact: "Australien hat etwa dreimal so viele Schafe wie Menschen." },
    { countryName: "Island", flagImageUrl: "https://flagcdn.com/w320/is.png", funFact: "In Island gibt es aufgrund des unberechenbaren Klimas absolut keine Stechmücken." },
    { countryName: "Großbritannien", flagImageUrl: "https://flagcdn.com/w320/gb.png", funFact: "Es ist im britischen Parlament gesetzlich verboten, eine Rüstung zu tragen." },
    { countryName: "Niederlande", flagImageUrl: "https://flagcdn.com/w320/nl.png", funFact: "Ein Viertel der Niederlande liegt unterhalb des Meeresspiegels." },
    { countryName: "Belgien", flagImageUrl: "https://flagcdn.com/w320/be.png", funFact: "Belgien hat weltweit die meisten Comic-Zeichner pro Quadratkilometer." },
    { countryName: "Luxemburg", flagImageUrl: "https://flagcdn.com/w320/lu.png", funFact: "Luxemburg ist das erste Land der Welt, das den gesamten öffentlichen Nahverkehr komplett kostenlos gemacht hat." },
    { countryName: "Schweden", flagImageUrl: "https://flagcdn.com/w320/se.png", funFact: "Schweden ist das Land mit den meisten Inseln weltweit – es sind über 260.000 Stück!" },
    { countryName: "Norwegen", flagImageUrl: "https://flagcdn.com/w320/no.png", funFact: "Im norwegischen Ort Longyearbyen ist es gesetzlich verboten zu sterben, weil der Permafrostboden die Körper nicht verwesen lässt." },
    { countryName: "Finnland", flagImageUrl: "https://flagcdn.com/w320/fi.png", funFact: "In Finnland gibt es mehr Saunen als Autos." },
    { countryName: "Dänemark", flagImageUrl: "https://flagcdn.com/w320/dk.png", funFact: "Die dänische Flagge ist die älteste kontinuierlich genutzte Nationalflagge der Welt (seit 1219)." },
    { countryName: "Portugal", flagImageUrl: "https://flagcdn.com/w320/pt.png", funFact: "Lissabon ist älter als Rom und gehört zu den ältesten Städten Westeuropas." },
    { countryName: "Griechenland", flagImageUrl: "https://flagcdn.com/w320/gr.png", funFact: "Griechenland hat über 2.000 Inseln, von denen aber nur etwa 170 bewohnt sind." },
    { countryName: "Türkei", flagImageUrl: "https://flagcdn.com/w320/tr.png", funFact: "Istanbul ist die einzige Metropole der Welt, die auf zwei Kontinenten (Europa und Asien) liegt." },
    { countryName: "Polen", flagImageUrl: "https://flagcdn.com/w320/pl.png", funFact: "Polen ist der weltweit größte Exporteur von Bernstein." },
    { countryName: "Tschechien", flagImageUrl: "https://flagcdn.com/w320/cz.png", funFact: "Tschechien hat pro Kopf den weltweit höchsten Bierkonsum." },
    { countryName: "Ungarn", flagImageUrl: "https://flagcdn.com/w320/hu.png", funFact: "Der berühmte Zauberwürfel (Rubik's Cube) wurde in Ungarn erfunden." },
    { countryName: "Irland", flagImageUrl: "https://flagcdn.com/w320/ie.png", funFact: "Wegen der eiszeitlichen Isolation gibt es in Irland traditionell keine wilden Schlangen." },
    { countryName: "Kenia", flagImageUrl: "https://flagcdn.com/w320/ke.png", funFact: "In Kenia herrscht eines der weltweit strengsten Verbote für Plastiktüten." },
    { countryName: "Südafrika", flagImageUrl: "https://flagcdn.com/w320/za.png", funFact: "Südafrika ist das einzige Land der Welt, das drei offizielle Hauptstädte hat: Pretoria, Kapstadt und Bloemfontein." },
    { countryName: "Ägypten", flagImageUrl: "https://flagcdn.com/w320/eg.png", funFact: "Die Erbauer der Pyramiden wurden nicht mit Geld, sondern oft mit Bier bezahlt." },
    { countryName: "Marokko", flagImageUrl: "https://flagcdn.com/w320/ma.png", funFact: "In Marokko gilt nicht das Herz, sondern die Leber als Symbol für die wahre Liebe." },
    { countryName: "Indien", flagImageUrl: "https://flagcdn.com/w320/in.png", funFact: "Indien ist die Heimat des Schachspiels, das dort vor über 1.500 Jahren erfunden wurde." },
    { countryName: "China", flagImageUrl: "https://flagcdn.com/w320/cn.png", funFact: "Obwohl China riesig ist und sich über fünf geografische Zeitzonen erstreckt, gilt im ganzen Land nur eine einzige offizielle Uhrzeit." },
    { countryName: "Südkorea", flagImageUrl: "https://flagcdn.com/w320/kr.png", funFact: "In Südkorea gilt die Zahl 4 als Unglückszahl, weshalb sie in Aufzügen oft durch den Buchstaben 'F' ersetzt wird." },
    { countryName: "Thailand", flagImageUrl: "https://flagcdn.com/w320/th.png", funFact: "Der offizielle Name von Bangkok besteht aus 168 Buchstaben und ist der längste Ortsname der Welt." },
    { countryName: "Vietnam", flagImageUrl: "https://flagcdn.com/w320/vn.png", funFact: "Vietnam ist nach Brasilien der zweitgrößte Kaffeesexporteur der Welt." },
    { countryName: "Indonesien", flagImageUrl: "https://flagcdn.com/w320/id.png", funFact: "Indonesien besteht aus über 17.000 Inseln und beheimatet die riesigen Komodowarane." },
    { countryName: "Argentinien", flagImageUrl: "https://flagcdn.com/w320/ar.png", funFact: "Der leidenschaftliche Tanz Tango wurde in den Straßen von Buenos Aires erfunden." },
    { countryName: "Mexiko", flagImageUrl: "https://flagcdn.com/w320/mx.png", funFact: "Die größte Pyramide der Welt steht nicht in Ägypten, sondern in Cholula, Mexiko (die Cholula-Pyramide)." },
    { countryName: "Kolumbien", flagImageUrl: "https://flagcdn.com/w320/co.png", funFact: "In Kolumbien ist es üblich, heiße Schokolade mit geschmolzenem Käse darin zu trinken." },
    { countryName: "Peru", flagImageUrl: "https://flagcdn.com/w320/pe.png", funFact: "Die Kartoffel stammt ursprünglich aus den peruanischen Anden, wo es über 4.000 Sorten gibt." },
    { countryName: "Chile", flagImageUrl: "https://flagcdn.com/w320/cl.png", funFact: "Chile ist das längste Land der Welt von Norden nach Süden gemessen (über 4.200 km)." },
    { countryName: "Neuseeland", flagImageUrl: "https://flagcdn.com/w320/nz.png", funFact: "In Neuseeland gibt es gesetzlich zwei offizielle Versionen der Nationalhymne: eine auf Englisch und eine auf Maori." },
    { countryName: "Mexiko", flagImageUrl: "https://flagcdn.com/w320/mx.png", funFact: "Mexiko-Stadt sinkt jedes Jahr um etwa 10 Zentimeter ab, weil sie auf einem ehemaligen Seeufer gebaut wurde." },
    { countryName: "Kuba", flagImageUrl: "https://flagcdn.com/w320/cu.png", funFact: "Kuba ist eines der ganz wenigen Länder der Welt, in denen Coca-Cola weder offiziell hergestellt noch verkauft werden darf." },
    { countryName: "Jamaika", flagImageUrl: "https://flagcdn.com/w320/jm.png", funFact: "Jamaika ist das einzige Land, dessen Flagge keine der Farben Rot, Weiß oder Blau enthält." },
    { countryName: "Madagaskar", flagImageUrl: "https://flagcdn.com/w320/mg.png", funFact: "Etwa 90 % der Tier- und Pflanzenarten auf Madagaskar gibt es nirgendwo sonst auf der Erde." },
    { countryName: "Ukraine", flagImageUrl: "https://flagcdn.com/w320/ua.png", funFact: "Die Flagge symbolisiert einen blauen Himmel über einem weiten, gelben Weizenfeld." },
    { countryName: "Kroatien", flagImageUrl: "https://flagcdn.com/w320/hr.png", funFact: "Die Krawatte wurde im 17. Jahrhundert von kroatischen Soldaten in Frankreich populär gemacht." },
    { countryName: "Rumänien", flagImageUrl: "https://flagcdn.com/w320/ro.png", funFact: "Rumänien hat fast die identische Flagge wie das afrikanische Land Tschad." },
    { countryName: "Bulgarien", flagImageUrl: "https://flagcdn.com/w320/bg.png", funFact: "In Bulgarien schüttelt man den Kopf für 'Ja' und nickt für 'Nein'." },
    { countryName: "Saudi-Arabien", flagImageUrl: "https://flagcdn.com/w320/sa.png", funFact: "Saudi-Arabien hat keine permanent fließenden Flüsse." },
    { countryName: "Iran", flagImageUrl: "https://flagcdn.com/w320/ir.png", funFact: "Das persische Neujahrsfest Nowruz wird exakt zum astronomischen Frühlingsbeginn gefeiert." },
    { countryName: "Israel", flagImageUrl: "https://flagcdn.com/w320/il.png", funFact: "Das Tote Meer in Israel ist so salzhaltig, dass man darin mühelos an der Oberfläche schwebt." },
    { countryName: "Singapur", flagImageUrl: "https://flagcdn.com/w320/sg.png", funFact: "Der Verkauf und Import von Kaugummi ist in Singapur seit 1992 gesetzlich verboten." },
    { countryName: "Malaysia", flagImageUrl: "https://flagcdn.com/w320/my.png", funFact: "In den Regenwäldern Malaysias wächst die Rafflesie, die größte Einzelblüte der Welt." },
    { countryName: "Philippinen", flagImageUrl: "https://flagcdn.com/w320/ph.png", funFact: "Wenn die Philippinen im Kriegszustand sind, wird die Nationalflagge verkehrt herum aufgehängt (das rote Feld oben)." },
    { countryName: "Pakistan", flagImageUrl: "https://flagcdn.com/w320/pk.png", funFact: "Mehr als die Hälfte aller handgenähten Fußbälle der Welt werden in einer einzigen pakistanischen Stadt (Sialkot) hergestellt." },
    { countryName: "Nigeria", flagImageUrl: "https://flagcdn.com/w320/ng.png", funFact: "Nigerias Filmindustrie, genannt 'Nollywood', produziert zahlenmäßig mehr Filme pro Jahr als Hollywood." },
    { countryName: "Ghana", flagImageUrl: "https://flagcdn.com/w320/gh.png", funFact: "Ghana war 1957 das erste afrikanische Land, das seine Unabhängigkeit von den Kolonialmächten erlangte." },
    { countryName: "Äthiopien", flagImageUrl: "https://flagcdn.com/w320/et.png", funFact: "Äthiopien nutzt einen eigenen Kalender, der dem westlichen Kalender um etwa 7 bis 8 Jahre hinterherhinkt." },
    { countryName: "Ecuador", flagImageUrl: "https://flagcdn.com/w320/ec.png", funFact: "Ecuador ist das erste Land der Welt, das die Rechte der Natur verfassungsrechtlich geschützt hat." },
    { countryName: "Uruguay", flagImageUrl: "https://flagcdn.com/w320/uy.png", funFact: "In Uruguay gibt es mehr Rinder als Menschen (Verhältnis etwa 3 zu 1)." },
    { countryName: "Bolivien", flagImageUrl: "https://flagcdn.com/w320/bo.png", funFact: "In Bolivien liegt der 'Salar de Uyuni', die größte Salzpfanne der Erde, die im Regen wie ein riesiger Spiegel wirkt." },
    { countryName: "Costa Rica", flagImageUrl: "https://flagcdn.com/w320/cr.png", funFact: "Costa Rica hat bereits im Jahr 1948 sein Militär komplett abgeschafft." },
    { countryName: "Panama", flagImageUrl: "https://flagcdn.com/w320/pa.png", funFact: "Panama ist der einzige Ort der Welt, an dem man die Sonne über dem Pazifik auf- und über dem Atlantik untergehen sehen kann." },
    { countryName: "Finnland", flagImageUrl: "https://flagcdn.com/w320/fi.png", funFact: "Finnland wird in internationalen Berichten regelmäßig zum glücklichsten Land der Welt gekürt." },
    { countryName: "Mongolei", flagImageUrl: "https://flagcdn.com/w320/mn.png", funFact: "Die Mongolei ist das am dünnsten besiedelte unabhängige Land der Welt." },
    { countryName: "Kasachstan", flagImageUrl: "https://flagcdn.com/w320/kz.png", funFact: "Kasachstan ist das größte Binnenland der Welt (ein Land ohne direkten Zugang zu einem offenen Weltmeer)." },
    { countryName: "Schweden", flagImageUrl: "https://flagcdn.com/w320/se.png", funFact: "Schweden ist so erfolgreich im Recycling, dass es Müll aus anderen Ländern importiert, um seine Fernwärmeanlagen zu betreiben." },
    { countryName: "Norwegen", flagImageUrl: "https://flagcdn.com/w320/no.png", funFact: "Der Lærdalstunnel in Norwegen ist mit 24,5 Kilometern der längste Straßentunnel der Welt." },
    { countryName: "Vatikanstadt", flagImageUrl: "https://flagcdn.com/w320/va.png", funFact: "Der Vatikan ist das kleinste unabhängige Land der Welt – sowohl nach Fläche als auch nach Einwohnerzahl." },
    { countryName: "Monaco", flagImageUrl: "https://flagcdn.com/w320/mc.png", funFact: "Monaco ist flächenmäßig so klein, dass der Central Park in New York City größer ist als das gesamte Land." },
    { countryName: "San Marino", flagImageUrl: "https://flagcdn.com/w320/sm.png", funFact: "San Marino gilt als die älteste noch bestehende Republik der Welt (gegründet im Jahr 301)." },
    { countryName: "Malta", flagImageUrl: "https://flagcdn.com/w320/mt.png", funFact: "Auf Malta gibt es so viele historische Kirchen, dass man theoretisch ein ganzes Jahr lang jeden Tag eine andere besuchen könnte." },
    { countryName: "Zypern", flagImageUrl: "https://flagcdn.com/w320/cy.png", funFact: "Zypern ist das erste Land, das den Umriss seiner eigenen Insel auf der Nationalflagge abbildet." },
    { countryName: "Serbien", flagImageUrl: "https://flagcdn.com/w320/rs.png", funFact: "Der teuerste Käse der Welt (Pule) wird in Serbien aus Eselsmilch hergestellt." },
    { countryName: "Slowakei", flagImageUrl: "https://flagcdn.com/w320/sk.png", funFact: "Die Slowakei hat weltweit die höchste Anzahl an Burgen und Schlössern pro Kopf." },
    { countryName: "Slowenien", flagImageUrl: "https://flagcdn.com/w320/si.png", funFact: "Mehr als die Hälfte der Landesfläche von Slowenien ist von dichten Wäldern bedeckt." },
    { countryName: "Estland", flagImageUrl: "https://flagcdn.com/w320/ee.png", funFact: "In Estland kann man seit Jahren bei Wahlen seine Stimme komplett digital über das Internet abgeben." },
    { countryName: "Lettland", flagImageUrl: "https://flagcdn.com/w320/lv.png", funFact: "Die lettische Flagge ist eine der ältesten dokumentierten Flaggen und wurde bereits im 13. Jahrhundert erwähnt." },
    { countryName: "Litauen", flagImageUrl: "https://flagcdn.com/w320/lt.png", funFact: "Litauen war im späten Mittelalter zeitweise das flächenmäßig größte Land Europas." },
    { countryName: "Albanien", flagImageUrl: "https://flagcdn.com/w320/al.png", funFact: "In Albanien gibt es geschätzt über 170.000 Betonbunker, die während des Kalten Krieges im ganzen Land gebaut wurden." },
    { countryName: "Mazedonien", flagImageUrl: "https://flagcdn.com/w320/mk.png", funFact: "Das Land änderte nach einem langen politischen Streit mit Griechenland seinen offiziellen Namen in Nordmazedonien." },
    { countryName: "Georgien", flagImageUrl: "https://flagcdn.com/w320/ge.png", funFact: "Georgien gilt archäologisch als die Wiege des Weinbaus, der dort seit über 8.000 Jahren betrieben wird." },
    { countryName: "Armenien", flagImageUrl: "https://flagcdn.com/w320/am.png", funFact: "In Armenien ist Schach ein verpflichtendes Schulfach für Kinder ab der zweiten Klasse." },
    { countryName: "Aserbaidschan", flagImageUrl: "https://flagcdn.com/w320/az.png", funFact: "Aserbaidschan wird oft als 'Land des Feuers' bezeichnet, da dort brennende Gasquellen direkt aus der Erde austreten." },
    { countryName: "Sri Lanka", flagImageUrl: "https://flagcdn.com/w320/lk.png", funFact: "Der Löwe auf der Flagge von Sri Lanka repräsentiert die ethnische Mehrheit der Singhalesen." },
    { countryName: "Bangladesch", flagImageUrl: "https://flagcdn.com/w320/bd.png", funFact: "Der rote Kreis auf der Flagge ist leicht nach links verschoben, damit er optisch zentriert wirkt, wenn die Flagge weht." },
    { countryName: "Malediven", flagImageUrl: "https://flagcdn.com/w320/mv.png", funFact: "Die Malediven sind das flachste Land der Erde, der höchste natürliche Punkt liegt nur 2,4 Meter über dem Meer." },
    { countryName: "Oman", flagImageUrl: "https://flagcdn.com/w320/om.png", funFact: "Die traditionell gekreuzten Dolche (Chandschar) sind das offizielle Staatswappen und zieren auch die Flagge." },
    { countryName: "Katar", flagImageUrl: "https://flagcdn.com/w320/qa.png", funFact: "Die Flagge von Katar ist die einzige Nationalflagge, die mehr als doppelt so breit wie hoch ist." },
    { countryName: "Vereinigte Arabische Emirate", flagImageUrl: "https://flagcdn.com/w320/ae.png", funFact: "In Dubai (VAE) steht mit dem Burj Khalifa das mit 828 Metern höchste Gebäude der Menschheit." },
    { countryName: "Kamerun", flagImageUrl: "https://flagcdn.com/w320/cm.png", funFact: "Kamerun wird wegen seiner landschaftlichen und kulturellen Vielfalt oft als 'Afrika im Miniaturformat' bezeichnet." },
    { countryName: "Kongo", flagImageUrl: "https://flagcdn.com/w320/cd.png", funFact: "Der Kongo-Fluss ist mit bis zu 220 Metern Wassertiefe der tiefste gemessene Fluss der Erde." },
    { countryName: "Simbabwe", flagImageUrl: "https://flagcdn.com/w320/zw.png", funFact: "Simbabwe beheimatet die Victoriafälle, einen der größten und spektakulärsten Wasserfälle der Welt." },
    { countryName: "Fidschi", flagImageUrl: "https://flagcdn.com/w320/fj.png", funFact: "Fidschi besteht aus über 330 Inseln, von denen der Großteil durch vulkanische Aktivität entstanden ist." },
    { countryName: "Paraguay", flagImageUrl: "https://flagcdn.com/w320/py.png", funFact: "Die Flagge von Paraguay ist die einzige Nationalflagge, die auf der Vorder- und Rückseite zwei unterschiedliche Wappen zeigt." }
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