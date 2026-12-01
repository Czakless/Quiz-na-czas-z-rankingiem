// Ustawienie czasu oraz nzawy użytkownika

const time_left = 15;

function startQuiz(user) {
    let timeLeft = 0;
    let timer = 0;

    $("#playerName").text(user);

    function startTimer() {
        clearInterval(timer);
        timeLeft = time_left;
        $("#timeLeft").text(timeLeft);

        timer = setInterval(function () {
            $("#timeLeft").text(--timeLeft);

            if(timeLeft <= 0){
                clearInterval(timer);
            }
        }, 1000);
    }

    startTimer();
}

// Rozpoczęcie po załadowaniu strony

$(function () {
    startQuiz(localStorage.getItem("User"));
});