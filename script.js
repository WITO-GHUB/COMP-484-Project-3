const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
const wpmDisplay = document.querySelector("#wpm");
const errorDisplay = document.querySelector("#errors");
const scoreList = document.querySelector("#top-scores");

// Timer and session
let timer = [0, 0, 0, 0];
let interval;
let timerRun = false;
let errorCount = 0;

// Add leading zero to numbers 9 or below (purely for aesthetics):
function zeroes(time) {
    if (time <= 9) {
        time = "0" + time;
    }
    return time;
}


// Run a standard minute/second/hundredths timer:
function startTimer() {
    let currentTime = zeroes(timer[0]) + ":" + zeroes(timer[1]) + "." + zeroes(timer[2]); // Formats as mm: ss: hh, minutes seconds, hundredths of seconds
    theTimer.innerHTML = currentTime;
    timer[3]++; // Each call adds .01 seconds
    timer[0] = Math.floor((timer[3]/100) / 60); // minutes
    timer[1] = Math.floor(timer[3]/100) - (timer[0] * 60); // seconds
    timer[2] = timer[3] - (timer[1] * 100) - (timer[0] * 6000);
}

// Match the text entered with the provided text on the page:

function match() {
    let wordInput = testArea.value;

    if (wordInput.length > 0) {
        startTimer();
    }

    let matchWithOutput = outputText.substring(0, wordInput.length);

    if (wordInput === outputText) {
        console.log ("Exact match");
    } else if (wordInput === matchWithOutput) {
        console.log ("Correct");
    } else {
        console.log ("Mismatch detected");
    }
}
// Start the timer:

function startTimer(){
    if (!timerRun) {
        timerRun = true;
        interval = setInterval(startTimer, 10);
    }
}


// Reset everything:


// Event listeners for keyboard input and the reset button:
testArea.addEventListener("keyup", match, false);