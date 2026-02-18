// ---------------- QUIZ QUESTIONS ----------------
const quiz = [
    {question: "Who scored the fastest century in ODI history?", options: ["AB de Villiers", "Corey Anderson", "Shahid Afridi", "Viv Richards"], answer: "AB de Villiers"},
    {question: "Which bowler has the most hat-tricks in international cricket?", options: ["Lasith Malinga", "Shoaib Akhtar", "Wasim Akram", "Brett Lee"], answer: "Lasith Malinga"},
    {question: "Who has the most wickets in Test cricket?", options: ["Muttiah Muralitharan", "Shane Warne", "Anil Kumble", "James Anderson"], answer: "Muttiah Muralitharan"},
    {question: "Who holds the record for highest batting average in Test cricket?", options: ["Don Bradman", "Steve Smith", "Virat Kohli", "Kumar Sangakkara"], answer: "Don Bradman"},
    {question: "Which team has won the most ICC Cricket World Cups?", options: ["Australia", "India", "West Indies", "Pakistan"], answer: "Australia"},
    // Add remaining 45 questions here...
];

// ---------------- VARIABLES ----------------
let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const questionNumber = document.getElementById("question-number");
const scoreCard = document.getElementById("score-card");
const finalScore = document.getElementById("final-score");
const finalPercent = document.getElementById("final-percent");
const playAgainBtn = document.getElementById("play-again");

const buttons = [option1, option2, option3, option4];

// ---------------- LOAD QUESTION ----------------
function loadQuestion(){
    let q = quiz[currentQuestion];
    questionEl.textContent = q.question;

    buttons.forEach((btn,i)=>{
        btn.textContent = q.options[i];
        btn.disabled = false;
        btn.classList.remove("correct","wrong");
    });

    resultEl.textContent = "";
    progressBar.style.width = ((currentQuestion)/quiz.length)*100 + "%";
    questionNumber.textContent = `Question ${currentQuestion+1} of ${quiz.length}`;
}
loadQuestion();

// ---------------- CHECK ANSWER ----------------
function checkAnswer(e){
    const selectedBtn = e.target;
    const selected = selectedBtn.textContent;

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    // Highlight correct and wrong
    buttons.forEach(btn => {
        if(btn.textContent === quiz[currentQuestion].answer){
            btn.classList.add("correct");
        } else if(btn === selectedBtn){
            btn.classList.add("wrong");
        }
    });

    // Show result
    if(selected === quiz[currentQuestion].answer){
        resultEl.textContent = "✅ Correct!";
        resultEl.style.color = "#00ff99";
        score++;
    } else {
        resultEl.textContent = `❌ Wrong! Correct answer: ${quiz[currentQuestion].answer}`;
        resultEl.style.color = "#ff4444";
    }
}

// ---------------- EVENT LISTENERS ----------------
buttons.forEach(btn => btn.addEventListener("click", checkAnswer));

nextBtn.addEventListener("click", ()=>{
    currentQuestion++;
    if(currentQuestion < quiz.length){
        loadQuestion();
    } else {
        // Hide quiz elements
        document.querySelector(".options").style.display = "none";
        nextBtn.style.display = "none";
        resultEl.style.display = "none";
        questionEl.style.display = "none";
        questionNumber.style.display = "none";
        progressBar.style.width = "100%";

        // Show score card
        finalScore.textContent = `Your Score: ${score}/${quiz.length}`;
        finalPercent.textContent = `Percentage: ${Math.round((score/quiz.length)*100)}%`;
        scoreCard.style.display = "flex";
    }
});

// ---------------- PLAY AGAIN ----------------
playAgainBtn.addEventListener("click", ()=>{
    currentQuestion = 0;
    score = 0;

    // Show quiz elements
    document.querySelector(".options").style.display = "block";
    nextBtn.style.display = "block";
    resultEl.style.display = "block";
    questionEl.style.display = "block";
    questionNumber.style.display = "block";

    // Hide score card
    scoreCard.style.display = "none";

    // Reset progress bar
    progressBar.style.width = "0%";

    // Load first question
    loadQuestion();
});
