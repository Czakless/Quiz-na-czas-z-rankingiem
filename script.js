$("#addUserName").click(function () {
    const name = $("#userName").val().trim();

    if (name.length === 0) {
        const type = "danger";

        $("#alertNullUserName").html(`
            <div class="alert alert-danger alert-dismissible" role="alert">
                <div>Nazwa użytkownika nie może być pusta!</div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`);
        return;
    } else {
        $("#alertNullUserName").empty();
    }
});
