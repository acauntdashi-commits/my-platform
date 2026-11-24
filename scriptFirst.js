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
let taskOperation;
let streak = 0;

function pickOperation() {
    let operation;

    if (Math.random() < 0.5) {
        operation = "+";
    } else {
        operation = "-";
    }
    return operation;
}

function calculate(a, b, operation) {
    let c;
    if (operation === "+") {
        c = a + b;
    } else {
        c = a - b;
    }
    return c;
}

function generateTask() {

    taskOperation = pickOperation();
    taskA = Math.floor(Math.random() * 11); // случайное целое от 0 до 10
    taskB = Math.floor(Math.random() * (11 - taskA)); // случайное целое от 0 до 10 - a, чтобы сумма не вышла за 10

    // для минуса меняем местами, если второе число больше первого 
    if (taskOperation === "-" && taskB > taskA) {
        const temp = taskA;
        taskA = taskB;
        taskB = temp;
    }

    taskC = calculate(taskA, taskB, taskOperation);
}

function showTask() {
    generateTask();
    addition.textContent = taskA + " " + taskOperation + " " + taskB + " = ?";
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




