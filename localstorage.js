const ranking = JSON.parse(localStorage.getItem("quizRanking")) || [];

localStorage.setItem("quizRanking", JSON.stringify(ranking));