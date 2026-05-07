let category = "";
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

let selectedQuestions = [];
let userAnswers = [];

/* =========================
   QUESTION DATABASE
========================= */

const questionBank = {

science:[
{
question:"What planet is called the Red Planet?",
options:["Earth","Mars","Venus","Jupiter"],
answer:"Mars"
},
{
question:"Which gas do plants absorb?",
options:["Oxygen","Nitrogen","Carbon Dioxide","Helium"],
answer:"Carbon Dioxide"
},
{
question:"Human heart has how many chambers?",
options:["2","3","4","5"],
answer:"4"
},
{
question:"Which vitamin comes from sunlight?",
options:["A","B","C","D"],
answer:"D"
},
{
question:"Boiling point of water?",
options:["90°C","100°C","120°C","80°C"],
answer:"100°C"
},
{
question:"Largest planet?",
options:["Earth","Mars","Jupiter","Saturn"],
answer:"Jupiter"
},
{
question:"What is H2O?",
options:["Water","Oxygen","Hydrogen","Salt"],
answer:"Water"
},
{
question:"Which organ helps us breathe?",
options:["Heart","Lungs","Brain","Kidney"],
answer:"Lungs"
},
{
question:"What force pulls objects to Earth?",
options:["Gravity","Pressure","Energy","Magnet"],
answer:"Gravity"
},
{
question:"Which blood cells fight infection?",
options:["RBC","WBC","Platelets","Plasma"],
answer:"WBC"
},
{
question:"How many bones in adult human body?",
options:["206","210","180","150"],
answer:"206"
},
{
question:"Sun is a?",
options:["Planet","Star","Galaxy","Moon"],
answer:"Star"
},
{
question:"Which gas do humans breathe in?",
options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"],
answer:"Oxygen"
},
{
question:"Earth revolves around?",
options:["Moon","Mars","Sun","Venus"],
answer:"Sun"
},
{
question:"Which part pumps blood?",
options:["Lungs","Kidney","Heart","Brain"],
answer:"Heart"
},
{
question:"Smallest planet?",
options:["Mercury","Earth","Mars","Venus"],
answer:"Mercury"
},
{
question:"Plants prepare food by?",
options:["Digestion","Photosynthesis","Respiration","Absorption"],
answer:"Photosynthesis"
},
{
question:"Which vitamin improves eyesight?",
options:["A","B","C","D"],
answer:"A"
},
{
question:"Which planet has rings?",
options:["Earth","Mars","Saturn","Mercury"],
answer:"Saturn"
},
{
question:"What is freezing point of water?",
options:["0°C","50°C","100°C","10°C"],
answer:"0°C"
}
],

math:[
{
question:"5 × 6 = ?",
options:["25","30","35","40"],
answer:"30"
},
{
question:"Square root of 81?",
options:["7","8","9","10"],
answer:"9"
},
{
question:"20 ÷ 5 = ?",
options:["2","3","4","5"],
answer:"4"
},
{
question:"9 × 9 = ?",
options:["72","81","91","99"],
answer:"81"
},
{
question:"100 - 45 = ?",
options:["45","50","55","60"],
answer:"55"
},
{
question:"7 + 8 = ?",
options:["13","14","15","16"],
answer:"15"
},
{
question:"15 × 2 = ?",
options:["25","30","35","40"],
answer:"30"
},
{
question:"144 ÷ 12 = ?",
options:["10","11","12","13"],
answer:"12"
},
{
question:"50 + 25 = ?",
options:["70","75","80","85"],
answer:"75"
},
{
question:"12 + 15 = ?",
options:["25","26","27","28"],
answer:"27"
},
{
question:"10 × 10 = ?",
options:["50","100","150","200"],
answer:"100"
},
{
question:"200 ÷ 2 = ?",
options:["50","100","150","200"],
answer:"100"
},
{
question:"8 × 7 = ?",
options:["54","56","58","60"],
answer:"56"
},
{
question:"90 - 20 = ?",
options:["60","70","80","90"],
answer:"70"
},
{
question:"25 + 25 = ?",
options:["40","45","50","55"],
answer:"50"
},
{
question:"18 ÷ 3 = ?",
options:["5","6","7","8"],
answer:"6"
},
{
question:"11 × 11 = ?",
options:["111","121","131","141"],
answer:"121"
},
{
question:"30 + 12 = ?",
options:["40","41","42","43"],
answer:"42"
},
{
question:"16 ÷ 4 = ?",
options:["2","3","4","5"],
answer:"4"
},
{
question:"99 + 1 = ?",
options:["100","101","102","103"],
answer:"100"
}
],

general:[
{
question:"Which country has Taj Mahal?",
options:["India","USA","Japan","China"],
answer:"India"
},
{
question:"Who invented telephone?",
options:["Bell","Newton","Tesla","Edison"],
answer:"Bell"
},
{
question:"Fastest land animal?",
options:["Tiger","Lion","Cheetah","Horse"],
answer:"Cheetah"
},
{
question:"National bird of India?",
options:["Peacock","Crow","Parrot","Sparrow"],
answer:"Peacock"
},
{
question:"Largest ocean?",
options:["Atlantic","Pacific","Indian","Arctic"],
answer:"Pacific"
},
{
question:"Capital of India?",
options:["Delhi","Mumbai","Chennai","Hyderabad"],
answer:"Delhi"
},
{
question:"Which festival is called festival of lights?",
options:["Holi","Diwali","Christmas","Eid"],
answer:"Diwali"
},
{
question:"National animal of India?",
options:["Tiger","Lion","Elephant","Horse"],
answer:"Tiger"
},
{
question:"Which planet do we live on?",
options:["Mars","Earth","Venus","Saturn"],
answer:"Earth"
},
{
question:"How many days in a week?",
options:["5","6","7","8"],
answer:"7"
},
{
question:"Largest continent?",
options:["Asia","Africa","Europe","Australia"],
answer:"Asia"
},
{
question:"Currency of India?",
options:["Dollar","Rupee","Euro","Yen"],
answer:"Rupee"
},
{
question:"Which color is in Indian flag?",
options:["Pink","Orange","Purple","Black"],
answer:"Orange"
},
{
question:"How many months in a year?",
options:["10","11","12","13"],
answer:"12"
},
{
question:"National flower of India?",
options:["Rose","Lotus","Sunflower","Lily"],
answer:"Lotus"
},
{
question:"Which animal gives milk?",
options:["Dog","Cow","Cat","Horse"],
answer:"Cow"
},
{
question:"Which day comes after Friday?",
options:["Sunday","Saturday","Monday","Thursday"],
answer:"Saturday"
},
{
question:"Who wrote Ramayana?",
options:["Valmiki","Kalidas","Tulsidas","Vyasa"],
answer:"Valmiki"
},
{
question:"Which bird can mimic humans?",
options:["Crow","Parrot","Sparrow","Peacock"],
answer:"Parrot"
},
{
question:"Which is largest mammal?",
options:["Elephant","Blue Whale","Tiger","Lion"],
answer:"Blue Whale"
}
],

programming:[
{
question:"Which language is used for web styling?",
options:["HTML","CSS","Python","Java"],
answer:"CSS"
},
{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup",
"Home Tool Markup"
],
answer:"Hyper Text Markup Language"
},
{
question:"Which language is best for AI?",
options:["Python","CSS","HTML","PHP"],
answer:"Python"
},
{
question:"Which tag inserts image in HTML?",
options:["<img>","<image>","<pic>","<photo>"],
answer:"<img>"
},
{
question:"JavaScript is mainly used for?",
options:[
"Styling",
"Database",
"Interactivity",
"Networking"
],
answer:"Interactivity"
},
{
question:"CSS stands for?",
options:[
"Cascading Style Sheets",
"Creative Style System",
"Colorful Style Sheet",
"Computer Style Sheet"
],
answer:"Cascading Style Sheets"
},
{
question:"Which symbol is used for comments in JS?",
options:["//","#","<!--","**"],
answer:"//"
},
{
question:"Which language runs in browser?",
options:["Python","Java","JavaScript","C"],
answer:"JavaScript"
},
{
question:"Which tag creates hyperlink?",
options:["<a>","<link>","<h1>","<img>"],
answer:"<a>"
},
{
question:"Which company developed Java?",
options:["Sun Microsystems","Google","Apple","IBM"],
answer:"Sun Microsystems"
}
],

sports:[
{
question:"How many players in cricket team?",
options:["9","10","11","12"],
answer:"11"
},
{
question:"National sport of India?",
options:["Cricket","Hockey","Football","Kabaddi"],
answer:"Hockey"
},
{
question:"Olympics held every ___ years?",
options:["2","3","4","5"],
answer:"4"
},
{
question:"Which sport uses racket?",
options:["Football","Cricket","Tennis","Hockey"],
answer:"Tennis"
},
{
question:"FIFA is related to?",
options:["Cricket","Football","Hockey","Tennis"],
answer:"Football"
},
{
question:"Virat Kohli belongs to?",
options:["Football","Cricket","Tennis","Hockey"],
answer:"Cricket"
},
{
question:"Which country hosted FIFA 2022?",
options:["Qatar","India","USA","Japan"],
answer:"Qatar"
},
{
question:"Which game uses bat?",
options:["Football","Tennis","Cricket","Hockey"],
answer:"Cricket"
},
{
question:"Which sport has NBA?",
options:["Basketball","Football","Cricket","Hockey"],
answer:"Basketball"
},
{
question:"Which country won 2011 Cricket WC?",
options:["Australia","India","England","Pakistan"],
answer:"India"
}
],

technology:[
{
question:"What does CPU stand for?",
options:[
"Central Processing Unit",
"Computer Personal Unit",
"Central Power Unit",
"Core Processing Unit"
],
answer:"Central Processing Unit"
},
{
question:"Which company made iPhone?",
options:["Samsung","Apple","Google","Nokia"],
answer:"Apple"
},
{
question:"1 Byte = ? bits",
options:["4","8","16","32"],
answer:"8"
},
{
question:"Brain of computer?",
options:["Mouse","Monitor","CPU","Keyboard"],
answer:"CPU"
},
{
question:"Which company created Windows?",
options:["Apple","Microsoft","Google","IBM"],
answer:"Microsoft"
},
{
question:"RAM is?",
options:["Permanent","Temporary","Storage","CPU"],
answer:"Temporary"
},
{
question:"Which device prints paper?",
options:["Scanner","Printer","Keyboard","Mouse"],
answer:"Printer"
},
{
question:"Android is developed by?",
options:["Apple","Google","Microsoft","Nokia"],
answer:"Google"
},
{
question:"Which storage is largest?",
options:["KB","MB","GB","TB"],
answer:"TB"
},
{
question:"Laptop is a?",
options:["Software","Hardware","Program","App"],
answer:"Hardware"
}
]

};

/* CATEGORY */

function selectCategory(cat, btn){

category = cat;

document.querySelectorAll('.category-btn')
.forEach(button => button.classList.remove('active'));

btn.classList.add('active');
}

/* START QUIZ */

function startQuiz(){

if(category === ""){

showPopup("Please Select Category ⚠️");
return;
}

selectedQuestions = [...questionBank[category]];

selectedQuestions =
selectedQuestions.sort(() => Math.random() - 0.5);

let qCount =
parseInt(document.getElementById('qCount').value);

selectedQuestions =
selectedQuestions.slice(0, qCount);

currentQuestion = 0;
score = 0;

userAnswers = new Array(selectedQuestions.length);

document.getElementById('start-screen')
.classList.add('hidden');

document.getElementById('quiz-screen')
.classList.remove('hidden');

loadQuestion();
}

/* LOAD QUESTION */

function loadQuestion(){

resetTimer();
startTimer();

let q = selectedQuestions[currentQuestion];

document.getElementById('question').innerText =
q.question;

document.getElementById('progress').innerText =
`Question ${currentQuestion + 1}/${selectedQuestions.length}`;

let progressPercent =
((currentQuestion + 1) / selectedQuestions.length) * 100;

document.getElementById('progress-fill').style.width =
progressPercent + "%";

let answersDiv =
document.getElementById('answers');

answersDiv.innerHTML = "";

q.options.forEach(option => {

let button =
document.createElement('button');

button.innerText = option;

if(userAnswers[currentQuestion] === option){

button.classList.add('active-option');
}

button.onclick = () => {

document.querySelectorAll('#answers button')
.forEach(btn => btn.classList.remove('active-option'));

button.classList.add('active-option');

userAnswers[currentQuestion] = option;
};

answersDiv.appendChild(button);

});

/* PREVIOUS BUTTON */

let prevBtn =
document.getElementById('prev-btn');

if(currentQuestion === 0){

prevBtn.style.display = "none";

}else{

prevBtn.style.display = "block";
}
}

/* NEXT QUESTION */

function nextQuestion(){

if(!userAnswers[currentQuestion]){

showPopup("Select an answer ⚠️");
return;
}

currentQuestion++;

if(currentQuestion < selectedQuestions.length){

loadQuestion();

}else{

finishQuiz();
}
}

/* PREVIOUS QUESTION */

function previousQuestion(){

if(currentQuestion > 0){

currentQuestion--;

loadQuestion();
}
}

/* FINISH QUIZ */

function finishQuiz(){

score = 0;

selectedQuestions.forEach((q,index)=>{

if(userAnswers[index] === q.answer){

score++;
}

});

showResult();
}

/* TIMER */

function startTimer(){

timeLeft = 15;

let timerText =
document.getElementById('timer');

timerText.innerText = timeLeft;

timer = setInterval(() => {

timeLeft--;

timerText.innerText = timeLeft;

if(timeLeft <= 5){

let timerBox =
document.querySelector('.timer-box');

timerBox.style.background = "#ffebee";

timerBox.style.color = "red";
}

/* TIME UP POPUP */

if(timeLeft === 0){

clearInterval(timer);

showPopup("⏰ Time's Up!");

setTimeout(() => {

currentQuestion++;

if(currentQuestion < selectedQuestions.length){

loadQuestion();

}else{

finishQuiz();
}

},1000);
}

},1000);
}

/* RESET TIMER */

function resetTimer(){

clearInterval(timer);

let timerBox =
document.querySelector('.timer-box');

timerBox.style.background = "#f3f0ff";

timerBox.style.color = "#6a5acd";
}

/* SHOW RESULT */

function showResult(){

document.getElementById('quiz-screen')
.classList.add('hidden');

document.getElementById('result-screen')
.classList.remove('hidden');

document.getElementById('score').innerText =
`${score}/${selectedQuestions.length}`;

let percent =
Math.round((score / selectedQuestions.length) * 100);

let performance =
document.getElementById('performance');

if(percent >= 80){

performance.innerHTML =
`Excellent Performance 🌟 <br>${percent}%`;

performance.style.color = "green";
}
else if(percent >= 50){

performance.innerHTML =
`Good Job 👍 <br>${percent}%`;

performance.style.color = "orange";
}
else{

performance.innerHTML =
`Keep Practicing 📚 <br>${percent}%`;

performance.style.color = "red";
}

/* REVIEW ANSWERS */

let resultScreen =
document.getElementById('result-screen');

let oldReview =
document.getElementById('review-box');

if(oldReview){

oldReview.remove();
}

let reviewBox =
document.createElement('div');

reviewBox.id = "review-box";

reviewBox.style.marginTop = "30px";

selectedQuestions.forEach((q,index)=>{

let div =
document.createElement('div');

div.style.marginBottom = "20px";
div.style.padding = "15px";
div.style.borderRadius = "15px";
div.style.background = "#f5f5f5";

let isCorrect =
userAnswers[index] === q.answer;

div.innerHTML = `
<h3>${index + 1}. ${q.question}</h3>

<p>
<b>Your Answer:</b>
<span style="color:${isCorrect ? 'green' : 'red'}">
${userAnswers[index] || "Not Answered"}
</span>
</p>

<p>
<b>Correct Answer:</b>
<span style="color:green">
${q.answer}
</span>
</p>
`;

reviewBox.appendChild(div);

});

resultScreen.appendChild(reviewBox);

launchConfetti();
}

/* RESTART */

function restart(){

location.reload();
}

/* POPUP */

function showPopup(message){

let popup =
document.createElement('div');

popup.className = "popup";

popup.innerText = message;

document.body.appendChild(popup);

setTimeout(() => {

popup.remove();

},1500);
}

/* CONFETTI */

function launchConfetti(){

for(let i=0; i<100; i++){

let confetti =
document.createElement('div');

confetti.className = "confetti";

confetti.style.left =
Math.random() * window.innerWidth + "px";

confetti.style.background =
`hsl(${Math.random()*360},100%,50%)`;

confetti.style.animationDuration =
(Math.random()*3 + 2) + "s";

document.body.appendChild(confetti);

setTimeout(() => {

confetti.remove();

},5000);
}
}