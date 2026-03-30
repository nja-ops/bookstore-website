const questions = [
    {
        question: "Ko je autor dela 'Na Drini ćuprija'?",
        answers: [
            { text: "Danilo Kiš" , correct: false},
            { text: "Ivo Andrić" , correct: true},
            { text: "Miloš Crnjanski" , correct: false},
            { text: "Meša Selimović" , correct: false},
        ]
    },
    {
    question: "Koje od navedenih je delo Desanke Maksimović",
        answers: [
            { text: "Glasovi u vetru" , correct: false},
            { text: "Vreme čuda" , correct: false},
            { text: "Seobe" , correct: false},
            { text: "Tražim pomilovanje" , correct: true},
        ]
    },
    {
        question: "'Čašu meda još niko ne popi,što je čašom žuči ne zagrči, čaša žuči ište čašu meda, smiješane najlakše se piju'",
            answers: [
                { text: "Gorski vijenac" , correct: true},
                { text: "Seobe" , correct: false},
                { text: "Koreni" , correct: false},
                { text: "Prokleta avlija" , correct: false},
            ]
        },
        {
            question: "Ko je napisao delo 'Idiot'",
                answers: [
                    { text: "Lav Tolstoj" , correct: false},
                    { text: "Ernest Hemingvej" , correct: false},
                    { text: "Alber Kami" , correct: false},
                    { text: "Dostojevski" , correct: true},
                ]
            },
            {
                question: "Glavni lik dela 'Nečista krv'",
                    answers: [
                        { text: "Milica" , correct: false},
                        { text: "Anja" , correct: false},
                        { text: "Sofka" , correct: true},
                        { text: "Mia" , correct: false},
                    ]
                },
            
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-butn");

let currentQuestionIndex = 0;
let score = 0;
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("butn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        } 
        button.addEventListener("click" , selectAnswer);
    });
}
function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedButn = e.target;
    const isCorrect = selectedButn.dataset.correct === "true";
    if(isCorrect){
        selectedButn.classList.add("correct");
        score++;
    }
    else{
        selectedButn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}
function showScore(){
resetState();
questionElement.innerHTML = `tvoj rezultat je ${score} od ${questions.length}!`;
nextButton.innerHTML = "Igraj ponovo";
nextButton.style.display = "block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}
nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
});
startQuiz();