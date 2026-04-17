const  hoursInput = document.querySelector('#hoursInput');
const  minutesInput = document.querySelector('#mintuesInput');
const  secondsInput = document.querySelector('#secondsInput');

const  hoursOutput = document.querySelector('#hoursOutput');
const  minutesOutput = document.querySelector('#minutesOutput');
const  secondsOutput = document.querySelector('#secondsOutput');

const startTimerBtn = document.querySelector('#startTimer');

let targetTime;
let timerInterval;

const updateTimer = () => {
    if (targetTime) {
        const differenceInSeconds = Math.floor(targetTime - Date.now()) / 1000;

        if (differenceInSeconds < 1 ) {
            clearInterval(timerInterval);
        }
        const hours = Math.floor(differenceInSeconds / 3600);
        const minutes = Math.floor(differenceInSeconds / 60) % 60;
        const seconds = Math.floor(differenceInSeconds % 60);

        hoursOutput.textContent = `${hours} Hours`;
        minutesOutput.textContent = `${minutes} Minutes`;
        secondsOutput.textContent = `${seconds} Seconds`
    };
}

startTimerBtn.addEventListener('click', () => {
    const futureHours = parseInt(hoursInput.value);
    const futureMinutes = parseInt(minutesInput.value);
    const futureSeconds = parseInt(secondsInput.value);

    const date = new Date();
    const currentHours = date.getHours();
    const currentMinutes = date.getMinutes();
    const currentSeconds = date.getSeconds();

    date.setHours(currentHours + futureHours);
    date.setMinutes(currentMinutes + futureMinutes);
    date.setSeconds(currentSeconds + futureSeconds);

    targetTime = date.getTime();
    updateTimer();    

    localStorage.setItem('targetTime', targetTime);
    timerInterval = setInterval(updateTimer, 500);
})


const storedTargetTime = localStorage.getItem('targetTime');

if (storedTargetTime) {
    targetTime = storedTargetTime
    updateTimer();
    timerInterval = setInterval(updateTimer, 500);
}

updateTimer();