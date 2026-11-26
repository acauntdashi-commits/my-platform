// --- Ящики для элементов страницы ---

const checkButton = document.querySelector("#checkButton");
const newTaskButton = document.querySelector("#newTask");
const answerInput = document.querySelector("#answer");
const addition = document.querySelector("#addition");
const feedback = document.querySelector("#feedback");

// --- Ящики для текущей задачи ---

let taskA;
let taskB;
let taskC;
let streak = 0;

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
    feedback.textContent = "";
    feedback.classList.remove("good", "bad", "gold");
}

newTaskButton.addEventListener("click", showTask);

function checkAnswer() {
    if (answerInput.value === "") {
        console.log("Поле пустое");
        return;
    }
    const guess = Number(answerInput.value);
    if (guess === taskC) {
        streak = streak + 1;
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
        setTimeout(showTask, 2000); // таймер
    } else {
        streak = 0;
        feedback.textContent = "Мимо. Правильный ответ: " + taskC;
        feedback.classList.add("bad");
    }
}

checkButton.addEventListener("click", checkAnswer);




