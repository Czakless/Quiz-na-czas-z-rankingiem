// Walidacja czy nazwa użytkownika jest wypełniona, Walidacja czy nazwa użytkownika się nie powtarza, Przekierowanie na quiz.html

$("#addUser").click(function () {
    const user = $("#user").val().trim();
    const ranking = JSON.parse(localStorage.getItem("quizRanking")) || [];

    if (user.length === 0) {
        $("label").eq(0).hide();
        $("#alertNullUser").html(`
            <div class="alert alert-danger alert-dismissible">
                <div>Nazwa użytkownika nie może być pusta!</div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`);
        return;
    }

    for(let i = 0; i < ranking.length; i++){
        if (ranking[i].user.toLowerCase() === user.toLowerCase()) {
            $("label").eq(0).hide();
            $("#alertNullUser").html(`
            <div class="alert alert-danger alert-dismissible">
                <div>Taka nazwa użytkownika już istnieje!</div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`);
        return;
        }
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

// Logika przycisku Zagraj

$(function () {
    $('#playBtn').on('click', function () {
        $("label").eq(0).show();
        $(this).addClass('d-none');
        $('#userForm').removeClass('d-none');
        $('#user').trigger('focus');
    });
    showRanking();
});