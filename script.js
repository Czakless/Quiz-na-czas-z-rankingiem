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

// Logika do przycisku graj

$(function () {
    $('#playBtn').on('click', function () {
        $(this).addClass('d-none');
        $('#userForm').removeClass('d-none');
        $('#user').trigger('focus');
    });
});