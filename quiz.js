// Ustawienie nazwy użytkownika

const time_left = 15;

function startQuiz(user) {
    let timeLeft = 0;
    let timer = 0;
    let score = 0;
    let correctCount = 0;
    const results = [];

    $("#playerName").text(user);
    $("#points").text(score);

    // Pasek z czasem na pytanie

    function startTimer() {
        clearInterval(timer);
        timeLeft = time_left;
        $("#timeLeft").css("width", "100%").removeClass("bg-warning bg-danger");

        timer = setInterval(function (){
            timeLeft--;
            $("#timeLeft").css("width", (timeLeft / time_left * 100) + "%");

            if(timeLeft <= 5){
                $("#timeLeft").addClass("bg-warning");
            }
            if (timeLeft <= 2){
                $("#timeLeft").removeClass("bg-warning").addClass("bg-danger");
            }            
            if(timeLeft <= 0){
                clearInterval(timer);
                results[current] = { q: question[current], choose: null, ok: false };
                $("#questionForm").addClass("d-none");
                $("#timeAlert").html(`
                    <div class="alert alert-danger mt-3 text-center">
                        <div class="mb-2">Czas się skończył!<br>Otrzymujesz 0 punktów!</div>
                        <button id="nextBtn" class="btn btn-primary">Następne pytanie</button>
                    </div>`);
            }
        }, 1000);
    }

    // Zapisywanie rankingu oraz sortowanie

    function saveScore(user, score){
        const ranking = JSON.parse(localStorage.getItem("quizRanking")) || [];

        ranking.push({ user: user, score: score });
        ranking.sort(function (a, b) {
            if (a.score > b.score) {
                return -1;
            }
            if (a.score < b.score) {
                return 1;
            }
            return 0;
        });

        localStorage.setItem("quizRanking", JSON.stringify(ranking.slice(0, 5)));
    }

    // Przejście do następnego pytania

    function nextQuestion(){
        current++;
        if(current >= question.length){
            saveScore(user, score);
            showResultModal(score, correctCount, question.length, results);
            return;
        }
        showQuestion();
        startTimer();
        $("#points").text(score);
    }
    // Przycisk Wróć w ekranie końcowym

    $(".card").on("click", "#endBtn", function (){
        window.location.href = "index.html"
    });

    // Przycisk Następne pytanie w alercie

    $("#timeAlert").on("click", "#nextBtn", function (){
        $("#timeAlert").empty();
        $("#questionForm").removeClass("d-none");
        nextQuestion();
    });

    // Przycisk Sprawdź

    $("#checkBtn").on("click", function (){
        const selected = $("#answers button.active");

        clearInterval(timer);
        $("#checkBtn").prop("disabled", true);
        $("#answers button").prop("disabled", true);

        const correct = question[current].data_correct;

        // Poprawna odpowiedź na zielono

        $("#answers button").each(function (){
            if($(this).attr("data-index") == correct){
                $(this).removeClass("btn-outline-primary");
                $(this).addClass("btn-success");
            }
        });

        // Zła odpowiedź na czerwono, dodawanie wyników do końca

        if(selected.attr("data-index") != correct){
            selected.removeClass("btn-outline-primary").addClass("btn-danger");
            results[current] = { q: question[current], choose: selected.text(), ok: false };
        } else {
            score += 10 + timeLeft;
            correctCount++;
            results[current] = { q: question[current], choose: selected.text(), ok: true };
        }

        setTimeout(nextQuestion, 2000);
    });

    startTimer();
    showQuestion();
}

// Losowanie pytań

function drawQuestions(count){
    const drawn = [];

    while(drawn.length < count){
        const index = Math.floor(Math.random() * data_questions.length);
        const item = data_questions[index];

        if(!drawn.includes(item)){
            drawn.push(item);
        }
    }

    return drawn;
}

// Ustawianie losowej kolejności odpowiedzi

function drawOrder(){
    const order = [];

    while (order.length < 4) {
        const index = Math.floor(Math.random() * 4);

        if(!order.includes(index)){
            order.push(index);
        }
    }

    return order;
}

const question = drawQuestions(10);
let current = 0;

// Wyświetlenie pytania oraz odpowiedzi

function showQuestion(){
    const q = question[current];

    $("#numberOfQuestion").text((current + 1) + "/10");
    $("#questionText").text(q.data_text);
    $("#answers").empty();
    $("#checkBtn").prop("disabled", true);

    const order = drawOrder();

    for(let i = 0; i < order.length; i++){
        const index = order[i];
        const button = $("<button></button>");

        button.addClass("btn btn-outline-primary w-100 mb-2");
        button.text(q.data_answers[index]);
        button.attr("data-index", index);

        button.on("click", function (){
            $("#answers button").removeClass("active");
            $(this).addClass("active");
            $("#checkBtn").prop("disabled", false);
        });

        $("#answers").append(button);
    }
}

// Rozpoczęcie po załadowaniu strony

$(function () {
    startQuiz(localStorage.getItem("User"));
});