const questions=[
    {
        question:"Which is the largest animal in the world?",
        answers:[
            {text:"Blue Whale", correct:true},
            {text:"Elephant", correct:false},
            {text:"Giraffe", correct:false},
            {text:"Great White Shark", correct:false}
        ]
    },
    {
        question:"What is the capital of France?",
        answers:[
            {text:"Berlin", correct:false},
            {text:"Madrid", correct:false},
            {text:"Paris", correct:true},
            {text:"Rome", correct:false}
        ]
    },
    {
        question:"Which planet is known as the Red Planet?",
        answers:[
            {text:"Earth", correct:false},
            {text:"Mars", correct:true},
            {text:"Jupiter", correct:false},
            {text:"Saturn", correct:false}
        ]
    },
    {
        question:"What is the chemical symbol for water?",
        answers:[
            {text:"H2O", correct:true},
            {text:"CO2", correct:false},
            {text:"O2", correct:false},
            {text:"NaCl", correct:false}
        ]
    }
];

const questionElement=document.getElementById("question");
const answerBtn=document.getElementById("answerbtn");
const nextBtn=document.getElementById("nextbtn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextBtn.textContent="Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNum=currentQuestionIndex+1;
    questionElement.textContent=questionNum+". "+currentQuestion.question;

    currentQuestion.answers.forEach(answer=>{
        const button=document.createElement("button");
        button.textContent=answer.text;
        button.classList.add("btn");
        answerBtn.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });

}

function resetState(){
    nextBtn.style.display="none";
    while(answerBtn.firstChild){
        answerBtn.removeChild(answerBtn.firstChild);
    }

}
function selectAnswer(e){
    const selectBtn=e.target;
    const isCorrect=selectBtn.dataset.correct==="true";
    if(isCorrect){
     selectBtn.classList.add("correct");
     score++;
    }else{
        selectBtn.classList.add("wrong");
    }
    Array.from(answerBtn.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
       
    nextBtn.style.display="block";
  
}

function showScore(){
    resetState();
    questionElement.textContent=`You scored ${score} out of ${questions.length}`;
    nextBtn.textContent="Play Again";
    nextBtn.style.display="block";
    nextBtn.removeEventListener("click", handelNextButton);
    nextBtn.addEventListener("click", startQuiz);
}

function handelNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextBtn.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length-1){
        handelNextButton();
    }else if(currentQuestionIndex===questions.length-1){
        showScore();

    }else{
        startQuiz();
    }    
});

startQuiz();

