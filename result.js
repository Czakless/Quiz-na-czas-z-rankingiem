// Wyświetlanie ekranu końcowego, Wyświetlanie poprawnych i błędnych pytań z odpowiedziami jako lista oraz możliwość przwijania

function showResultModal(score, correctCount, total, results){
    $("#resultScore").text(score);
    $("#resultCorrect").text(correctCount + "/" + total);

    const box = $("#resultWrong").empty();
    box.append($("<h6></h6>").addClass("mt-3").text("Twoje odpowiedzi:"));

    const list = $("<ul></ul>").addClass("list-group").css({ "max-height": "300px", "overflow-y": "auto" });

    for(let i = 0; i < results.length; i++){
        const r = results[i];
        const item = $("<li></li>").addClass("list-group-item");

        item.append($("<div></div>").css("font-weight", "bold").text((i + 1) + ". " + r.q.data_text));

        if(r.ok){
            item.addClass("list-group-item-success");
            item.append($("<div></div>").text("Twoja odpowiedź: " + r.choose));
        } else{
            item.addClass("list-group-item-danger");

            let yours;
            if(r.choose === null){
                yours = "brak odpowiedzi";
            } else{
                yours = r.choose;
            }
            item.append($("<div></div>").text("Twoja odpowiedź: " + yours));
            item.append($("<div></div>").css("font-weight", "bold").text("Poprawna odpowiedź: " + r.q.data_answers[r.q.data_correct]));
        }

        list.append(item);
    }

    box.append(list);
    const element = document.getElementById("resultModal");
    const modal = new bootstrap.Modal(element);
    modal.show();
}