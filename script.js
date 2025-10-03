// Get the display element
const display = document.getElementById("display");

// Variables for timer logic
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

// Start function
function start(){
    if(!isRunning){
        // Adjust startTime so stopwatch resumes from where it stopped 
        startTime = Date.now() - elapsedTime;

        // Call update() every 10ms 
         timer = setInterval(update, 10);
         isRunning = true;
    }
}

// Stop function 
function stop(){
    if(isRunning){
        // Stop the interval 
        clearInterval(timer);
        isRunning = false;
    }
}

// Reset function 
function reset(){
    clearInterval(timer);    //Stop any running timer 
    isRunning = false;      // Reset any running state          
    elapsedTime = 0;
    display.textContent = "00:00:00:00";    //Reset dispay 
}


//Update function (runs every 10ms)
function update(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;


//Calculate time units
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    //Display with leading zeros

    display.textContent =  `${hours}:${minutes}:${seconds}:${milliseconds}`;

}


//Function to add leading zeros (e.g., 01 instead of 1
function pad(unit) {
    return unit.toString().padStart(2, "0");
}