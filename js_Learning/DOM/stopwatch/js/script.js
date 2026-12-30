let millisecond = 0;
let second = 0;
let minutes = 0;

let timerInterval;

const display = () => {
    let min = document.querySelector("#minutes").innerText =
        (minutes >= 10) ? minutes : `0${minutes}`;

    let sec = document.querySelector("#seconds").innerText =
        (second >= 10) ? second : `0${second}`;

    let ms = document.querySelector("#milliseconds").innerText =
        (millisecond >= 10) ? millisecond : `0${millisecond}`;

    // Popup Final Time
    document.querySelector("#minutes").innerText = min;
    document.querySelector("#seconds").innerText = sec;
    document.querySelector("#milliseconds").innerText = ms;

    document.querySelector("#finalTime").innerText = `${min}:${sec}:${ms}`; minutes;

    // Popup Details
    document.querySelector("#totalMinutes").innerText = minutes;
    document.querySelector("#totalSeconds").innerText = second;
    document.querySelector("#totalMilliseconds").innerText = millisecond;
};

const startTimer = () => {
    if (timerInterval !== undefined) {
        return;
    }

    timerInterval = setInterval(() => {
        millisecond++;

        if (millisecond > 59) {
            second++;
            millisecond = 0;
        }

        if (second > 59) {
            minutes++;
            second = 0;
        }
        display();
    }, 10);
};

const stopTimer = () => {
    clearInterval(timerInterval);
    timerInterval = undefined;
};

const popupCloseBtn = () => {
    document.querySelector("#popup").style.display = "none";
};

document.querySelector("#start").addEventListener('click', () => {
    startTimer();

});

document.querySelector("#stop").addEventListener('click', () => {
    stopTimer();
    document.querySelector("#popup").style.display = "block";
    display();
});

document.querySelector("#reset").addEventListener('click', () => {
    stopTimer();

    minutes = 0;
    second = 0;
    millisecond = 0;
    display();
});

document.querySelector("#close").addEventListener('click', () => {
    popupCloseBtn();
});

document.querySelector("#closeBtn").addEventListener('click', () => {
    popupCloseBtn();
});


