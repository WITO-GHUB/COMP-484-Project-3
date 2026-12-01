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
function runTimer() {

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

    let matchWithOutput = originText.substring(0, wordInput.length);

    if (wordInput === originText) {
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
        interval = setInterval(runTimer, 10);
    }
}

// Reset everything:

function reset() {

    clearInterval(interval);
    interval = null;
    timerRun = false;
    timer = [0, 0, 0, 0];

    testArea.value= "";
    testArea.focus();

    theTimer.innerHTML = "00:00:00";
    testWrapper.style.borderColor = "grey";

    errorCount = 0;
    errorDisplay.innerHTML = "0";
    wpmDisplay.innerHTML ="0";

    showParagraph();
}

// Event listeners for keyboard input and the reset button:
testArea.addEventListener("keyup", match, false);
resetButton.addEventListener("click", reset, false);

// Show paragraph (random)

function showParagraph(){
    
    let newText = originText;
    while (newText === originText) {
        newText = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    }

    originText = newText;
    document.querySelector("#origin-text p").innerHTML = originText;
}

showParagraph();