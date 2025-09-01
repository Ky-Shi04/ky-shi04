async function loadQuiz() {
    const res = await fetch("data.json");
    const data = await res.json();
    const problem = data.problems[0]; // 最初の1問だけ表示
  
    document.getElementById("question").textContent = problem.question;
    const choicesDiv = document.getElementById("choices");
  
    problem.choices.forEach(choice => {
      const btn = document.createElement("button");
      btn.textContent = choice;
      btn.onclick = () => {
        if (choice === problem.answer) {
          document.getElementById("result").textContent = "正解！ 🎉";
        } else {
          document.getElementById("result").textContent = "不正解… ヒント: " + problem.hint;
        }
      };
      choicesDiv.appendChild(btn);
    });
  }
  loadQuiz();