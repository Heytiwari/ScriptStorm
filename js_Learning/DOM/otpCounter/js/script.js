let second = 0;
let minutes = 0;

const display = () => {
    document.querySelector("#minutes").innerText =
        (minutes <= 10) ? minutes : `0${minutes}`;
    document.querySelector("#minutes").innerText =
        (second <= 10) ? second : `0${second}`;
    
}

const startTimer = () => {
    setInterval(() => {
        if (second < 1) {
            minutes--
            second += minutes;
        }

        if (minutes < second) {
            second--;
            minutes = 0;
        }
    }, 10);
}

document.querySelector("#resendBtn").addEventListener('click', () => {
    document.querySelector("#timer").style.display = "block";
    document.querySelector("#time").style.display = "block";
});