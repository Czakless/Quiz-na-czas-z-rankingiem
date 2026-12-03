// Ustawienie czasu oraz nzawy użytkownika

const time_left = 15;

function startQuiz(user) {
    let timeLeft = 0;
    let timer = 0;

    $("#playerName").text(user);

    function startTimer() {
        clearInterval(timer);
        timeLeft = time_left;
        $("#timeLeft").css("width", "100%").removeClass("bg-danger");

        timer = setInterval(function (){
            timeLeft--;
            $("#timeLeft").css("width", (timeLeft / time_left * 100) + "%");

            if(timeLeft <= 5){
                $("#timeLeft").addClass("bg-danger");
            }

            if(timeLeft <= 0){
                clearInterval(timer);
                $("#questionForm").addClass("d-none");
                $("#timeAlert").html(`
                    <div class="alert alert-danger mt-3 text-center">
                        <div class="mb-2">Czas się skończył!<br>Otrzymujesz 0 punktów!</div>
                        <button id="nextBtn" class="btn btn-primary">Następne pytanie</button>
                    </div>`);
            }
        }, 1000);
    }

    // Przycisk Następne pytanie w alercie
    
    $("#timeAlert").on("click", "#nextBtn", function (){
        $("#timeAlert").empty();
        current++;
        $("#questionForm").removeClass("d-none");
        showQuestion();
        startTimer();
    });

    // Przycisk Następne pytanie

    $("#checkBtn").on("click", function (){
        clearInterval(timer);
        current++;
        showQuestion();
        startTimer();
    });

    startTimer();
    showQuestion();
}

// Losowanie pytań

function drawQuestions(count){
    const drawn = [];

    while(drawn.length < count){
        const index = Math.floor(Math.random() * pytania.length);
        const item = pytania[index];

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


function showQuestion(){
    const q = question[current];

    $("#numberOfQuestion").text((current + 1) + "/10");
    $("#questionText").text(q.tresc);
    $("#answers").empty();

    const order = drawOrder();

    for(let i = 0; i < order.length; i++){
        const index = order[i];
        const button = $("<button></button>");

        button.addClass("btn btn-outline-primary w-100 mb-2");
        button.text(q.odpowiedzi[index]);

        button.on("click", function (){
            $("#answers button").removeClass("active");
            $(this).addClass("active");
        });

        $("#answers").append(button);
    }
}

// Rozpoczęcie po załadowaniu strony

$(function () {
    startQuiz(localStorage.getItem("User"));
});