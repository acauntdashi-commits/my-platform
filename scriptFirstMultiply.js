// --- Ящики для элементов страницы ---

const checkButton = document.querySelector("#checkButton");
const newTaskButton = document.querySelector("#newTask");
const answerInput = document.querySelector("#answer");
const addition = document.querySelector("#addition");
const feedback = document.querySelector("#feedback");
const correctCounter = document.querySelector("#correctCount");
const wrongCounter = document.querySelector("#wrongCount");
const timeLeftBox = document.querySelector("#timeLeft");
const restartButton = document.querySelector("#restartButton");

// --- Ящики для текущей задачи ---

let taskA;
let taskB;
let taskC;
let streak = 0;
let correctCount = 0;
let wrongCount = 0;
let secondsLeft = 60;
let timerId = null; // здесь живет тикающий таймер

function calculate(a, b) {
    let c = a * b;
    return c;
}

function generateTask() {
    taskA = Math.floor(Math.random() * 8) + 2; // случайное целое от 2 до 9
    taskB = Math.floor(Math.random() * 8) + 2; // случайное целое от 2 до 9
    taskC = calculate(taskA, taskB);
}

function showTask() {
    generateTask();
    addition.textContent = taskA +  " × " + taskB + " = ?";
}

newTaskButton.addEventListener("click", showTask);

function checkAnswer() {
    feedback.textContent = "";
    feedback.classList.remove("good", "bad", "gold");
    if (answerInput.value === "") {
        console.log("Поле пустое");
        return;
    }
    const guess = Number(answerInput.value);
    if (guess === taskC) {
        streak = streak + 1;
        correctCount = correctCount + 1;
        correctCounter.textContent = correctCount;
        if (streak === 10) {
            feedback.textContent = "Десять подряд! 🏆 Счет: 10";
            feedback.classList.add("gold");
        } else if (streak === 5) {
            feedback.textContent = "Пять подряд! 🔥 Счет: 5";
            feedback.classList.add("gold");
        } else {
            feedback.textContent = "Правильно. Счет: " + streak;
            feedback.classList.add("good");
        }
        answerInput.value = "";
        showTask();
        answerInput.focus(); //курсор сам встает в поле
    } else {
        streak = 0;
        wrongCount = wrongCount + 1;
        wrongCounter.textContent = wrongCount;
        feedback.textContent = "Мимо. Правильный ответ: " + taskC;
        feedback.classList.add("bad");
    }
}

function startGame() {

    if (timerId !== null) {
        clearInterval(timerId); // погасить старый таймер, если был
    }
    secondsLeft = 60;
    correctCount = 0;
    wrongCount = 0;
    streak = 0;
    correctCounter.textContent = correctCount;
    wrongCounter.textContent = wrongCount;
    answerInput.disabled = false;
    showTask();

    timerId = setInterval(tick, 1000);
}

function tick() {
    secondsLeft = secondsLeft - 1;
    timeLeftBox.textContent = secondsLeft;

    if (secondsLeft === 0) {
        clearInterval(timerId); // остановить тиканье
        answerInput.disabled = true; // закрыть ввод
        feedback.textContent = "Минута вышла! Верных ответов: " + correctCount;
        feedback.classList.add("gold");
    }
}
checkButton.addEventListener("click", checkAnswer);
restartButton.addEventListener("click", startGame);
startGame(); // первый запуск при загрузке страницы




