function startQuiz() {
  document.getElementById("quizIntro").style.display = "none"
  document.getElementById("quizForm").style.display = "block"

  const quizContainer = document.getElementById("quizContainer")
  quizContainer.innerHTML = ""

  quizData.forEach((item, index) => {
    const questionDiv = document.createElement("div")
    questionDiv.className = "quiz-question mb-4 p-3 border rounded"

    let optionsHTML = ""
    item.options.forEach((option, optIndex) => {
      optionsHTML += `
        <div class="form-check">
          <input class="form-check-input" type="radio" 
                 name="question${index}" 
                 id="q${index}o${optIndex}" 
                 value="${optIndex}">
          <label class="form-check-label" for="q${index}o${optIndex}">
            ${option}
          </label>
        </div>
      `
    })

    questionDiv.innerHTML = `
      <label><strong>Question ${index + 1} :</strong> ${item.question}</label>
      ${optionsHTML}
    `

    quizContainer.appendChild(questionDiv)
  })
}

function submitQuiz(event) {
  event.preventDefault()

  let score = 0
  const answers = []

  quizData.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question${index}"]:checked`)
    const userAnswer = selected ? parseInt(selected.value) : -1
    const isCorrect = userAnswer === item.correct

    if (isCorrect) score++

    answers.push({
      question: item.question,
      userAnswer: userAnswer >= 0 ? item.options[userAnswer] : "Non répondu",
      correctAnswer: item.options[item.correct],
      isCorrect: isCorrect,
    })
  })

  displayResults(score, answers)
}

function displayResults(score, answers) {
  document.getElementById("quizForm").style.display = "none"
  document.getElementById("quizResults").style.display = "block"

  const percentage = Math.round((score / quizData.length) * 100)
  const scoreDisplay = document.getElementById("scoreDisplay")

  scoreDisplay.innerHTML = `
    <div style="font-size: 2.2rem;">${score}/${quizData.length}</div>
    <div style="font-size: 1.3rem;">${percentage}%</div>
  `

  const correctAnswersDiv = document.getElementById("correctAnswers")
  correctAnswersDiv.innerHTML = '<h4 class="mb-4">Réponses :</h4>'

  answers.forEach((answer, index) => {
    const color = answer.isCorrect ? "green" : "red"

    correctAnswersDiv.innerHTML += `
      <div class="p-3 border rounded mb-3">
        <strong>Question ${index + 1} :</strong> ${answer.question}<br>
        <span style="color:${color};">Votre réponse : ${answer.userAnswer}</span><br>
        <em>Bonne réponse : ${answer.correctAnswer}</em>
      </div>
    `
  })
}

function restartQuiz() {
  document.getElementById("quizResults").style.display = "none"
  document.getElementById("quizIntro").style.display = "block"
}
