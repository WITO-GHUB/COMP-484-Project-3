const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
let originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
const wpmDisplay = document.querySelector("#wpm");
const errorDisplay = document.querySelector("#errors");
const scoreList = document.querySelector("#top-scores");
const paragraphs = ["The quick brown fox jumps over the lazy dog.", "The sun aint even up yet, I am thinking about the check, woke up in the morning bust down me a brick, Gave metro a million told him not to quit. East Atlanta zone six gucci really rich.", 
    "From the halls of Montezuma, to the shores of Tripoli.", "California University State University of Northridge is a public university located in Northridge, California.", "This is my third project for the computer science class, COMP484 at California State University, Northridge"
]

const colorIdle = "grey";
const colorCorrect = "blue";
const colorType = "red";
const colorDone = "green";

const storageKey = "typingTestTopScores";

// Timer and session
let timer = [0, 0, 0, 0];
let interval;
let timerRun = false;
let errorCount = 0;
let previousLength = 0;
let testDone = false;

// Add leading zero to numbers 9 or below (purely for aesthetics):
function zeroes(time) {

    if (time <= 9) {
        time = "0" + time;
    }
    return time;
}

function formatting(tick) {
    
    let minutes = Math.floor(tick / 6000);
    let seconds = Math.floor(tick / 100) % 60;
    let hundredths = tick % 100;
    return zeroes(minutes) + " : " + zeroes(seconds) + " : " + zeroes(hundredths);
}

function calculateWpm(characterCount, totalSeconds) {
    
    if (totalSeconds <= 0) {
        return 0;
    }
    return Math.round((characterCount / 5) / (totalSeconds / 60));
}



// Run a standard minute/second/hundredths timer:
function runTimer() {

    let currentTime = zeroes(timer[0]) + ":" + zeroes(timer[1]) + "." + zeroes(timer[2]); // Formats as mm: ss: hh, minutes seconds, hundredths of seconds
    theTimer.innerHTML = currentTime;
    timer[3]++; // Each call adds .01 seconds
    timer[0] = Math.floor((timer[3]/100) / 60); // minutes
    timer[1] = Math.floor(timer[3]/100) - (timer[0] * 60); // seconds
    timer[2] = timer[3] - (timer[1] * 100) - (timer[0] * 6000);
}

function loadScores() {
    
    try {
        let saved = JSON.parse(localStorage.getItem(storageKey));
        return Array.isArray(saved) ?  saved : [];
    } catch (error) {
        return [];
    }
}

function saveScore(tick, wpm) {

    let scores= loadScores();
    scores.push({tick: tick, wpm: wpm});
    scores.sort(function(a, b) {
        return a.tick - b.tick;
    });
    localStorage.setItem(storageKey, JSON.stringify(scores.slice(0,3)));
    }

function displayScores(){

    let scores = loadScores();
    scoreList.innerHTML = "";

    if (scores.length === 0) {
        scoreList.innerHTML = " No top scores yet"
        return;
    }

    scores.forEach(function(score) {
        
        let item = document.createElement("li");
        item.textContent = formatting(score.tick) + " (" + score.wpm + " WPM)";
        scoreList.appendChild(item);
    });
}

function testFinished() {

    clearInterval(interval);
    interval = null;
    timerRun = false;
    testDone = true;

    theTimer.innerHTML = formatting(timer[3]);
    let finalWpm = calculateWpm(originText.length, timer[3] / 100);
    wpmDisplay.innerHTML = finalWpm;

    testWrapper.style.borderColor = colorDone;
    testArea.disabled = true;

    saveScore(timer[3], finalWpm);
    displayScores();
}

// Match the text entered with the provided text on the page:

function match() {

   if (testDone) {
     return;
   }

   let wordInput = testArea.value;

   if (wordInput.length > 0) {
    startTimer();
   }


   if (wordInput.length > previousLength) {

    let newIndex = wordInput.length - 1;
    
    if (wordInput[newIndex] !== originText[newIndex]) {
        errorCount++
        errorDisplay.innerHTML = errorCount;
    }
    }
    previousLength = wordInput.length;

    let matchWithOutput = originText.substring(0, wordInput.length);

    if (wordInput === originText) {
        testFinished();
        return;
    }

    if (wordInput.length === 0) {
        testWrapper.style.borderColor = colorIdle;
    } else if (wordInput === matchWithOutput) {
        testWrapper.style.borderColor = colorCorrect;
    } else { testWrapper.style.borderColor = colorType;
    }

    if (timer[3] >= 200) {
        wpmDisplay.innerHTML = calculateWpm(wordInput.length, timer[3] / 100);
    }
}

// Start the timer:

function startTimer(){

    if (!timerRun) {
        timerRun = true;
        interval = setInterval(runTimer, 10);
    }
}

// Reset everything:

function reset() {

    clearInterval(interval);
    interval = null;
    timerRun = false;
    timer = [0, 0, 0, 0];
    testDone = false;
    wasMatching = true;
    previousLength = 0;

    testArea.value= "";
    testArea.disabled = false;
    testArea.focus();

    theTimer.innerHTML = "00:00:00";
    testWrapper.style.borderColor = "grey";

    errorCount = 0;
    errorDisplay.innerHTML = "0";
    wpmDisplay.innerHTML ="0";

    showParagraph();
}


// Show paragraph (random)

function showParagraph(){
    
    let newText = originText;
    while (newText === originText) {
        newText = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    }

    originText = newText;
    document.querySelector("#origin-text p").innerHTML = originText;
}

// Event listeners for keyboard input and the reset button:
testArea.addEventListener("keyup", match, false);
resetButton.addEventListener("click", reset, false);

showParagraph();
displayScores();