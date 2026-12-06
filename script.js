// Sprawdzanie czy nazwa użytkownika nie jest pusta oraz przekierowywuje na quiz.html

$("#addUser").click(function () {
    const user = $("#user").val().trim();

    if (user.length === 0) {
        $("#alertNullUser").html(`
            <div class="alert alert-danger alert-dismissible" role="alert">
                <div>Nazwa użytkownika nie może być pusta!</div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`);
        return;
    }

    localStorage.setItem("User", user);
    window.location.href = "quiz.html";
});

// Wyświetlanie rankingu

function showRanking(){
    const ranking = JSON.parse(localStorage.getItem("quizRanking")) || [];
    const list = $("#ranking");

    list.empty();

    if(ranking.length === 0){
        list.html("<li class='list-group-item'>Brak wyników</li>");
        return;
    }

    for(let i = 0; i < ranking.length; i++){
        const item = $("<li></li>").addClass("list-group-item d-flex justify-content-between");
        item.append($("<span></span>").text(ranking[i].user));
        item.append($("<strong></strong>").text(ranking[i].score));
        list.append(item);
    }
}

// Logika do przycisku graj

$(function () {
    $('#playBtn').on('click', function () {
        $(this).addClass('d-none');
        $('#userForm').removeClass('d-none');
        $('#user').trigger('focus');
    });
    showRanking();
});