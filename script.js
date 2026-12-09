const question = [
    {
        question: "What is the largest animal in the world?",
        answers: [
            { text: Shark, correct: false},
            { text: Elephant, correct: false},
            { text: BlueWhale, correct: true},
            { text: Giraffe, correct: false}
        ]
    },
    {
       question: "What is the smallest country in the world?",
        answers: [
            { text: Bhutan, correct: false},
            { text: Nepal, correct: false},
            { text: Vatican-City, correct: true},
            { text: China, correct: false}
        ] 
    },
    {
       question: "What is the largest desert in the world?",
        answers: [
            { text: Thar, correct: false},
            { text: Gobi, correct: false},
            { text: Antarctica, correct: true},
            { text: Sahara, correct: false}
        ] 
    },
    {
       question: "What is the smallest continent in the world?",
        answers: [
            { text: Asia, correct: false},
            { text: Arctic, correct: false},
            { text: Australia, correct: true},
            { text: Africa, correct: false}
        ] 
    }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    let currentQuestion = question[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
    });
}