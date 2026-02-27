'use strict';

/* ================= БАЗА ЗАДАНИЙ ================= */

const TASKS = {
    1: {
        5: '<img src="ft05.png">',
        6: '<img src="ft6.png">',
        7: '<img src="ft07.png">',
        8: '<img src="ft08.png">',
        9: '<img src="ft09.png">',
        10: '<img src="ft10.png">',
        11: '<img src="ft11.png">',
        12: '<img src="ft12.png">',
        13: '<img src="ft13.png">',
        14: 'Водитель автомобиля начал торможение. За секунду после начала торможения автомобиль проехал 15 м, а за каждую следующую секунду он проезжал на 3 метра меньше, чем за предыдущую. Сколько метров автомобтль прошёл до полной остановки',
        15: '<img src="ft15.png">',
        16: '<img src="ft16.png">',
        17: 'Острый угол ромба равен 62 градусам. Сколько грудусов состовляет угол между стороной и меньшей диагональю ромба?',
        18: '<img src="ft18.png">',
        19: 'Какие из следующих утверждений являются истинными высказываниями? 1: У любой трапеции боковые стороны равны. 2: Через любую точку, лежащую вне окружности, можно провести две касательные к этой окружности. 3: Сумма углов выпуклого четырехугольника равна 360 градусам. В ответ запишите номера выбранных утверждений без пробелов, запятых и других допол - нительных символов.'
    },
    2: {
        5: '<img src="ft205.png">',
        6: 'Найдите значение выражения 9,3 + 7,8',
        7: '<img src="ft207.png">',
        8: '<img src="ft208.png">',
        9: 'Найдите корень уравнения 2(x+11)=3',
        10: 'Найдите вероятность того, что сумма двух последних цифр случайного телефонного номера равна 7.',
        11: '<img src="ft211.png">',
        12: '<img src="ft212.png">',
        13: '<img src="ft213.png">',
        14: 'Поезд начал движение от станции. За первую секунду состав сдвинулся на 1 м, а каждую следующую секунду он проходит на 0,2 м больше, чем в предыдущую. Сколько метров состав прошел за первые 8 секунд движения?',
        15: '<img src="ft215.png">',
        16: '<img src="ft216.png">',
        17: '<img src="ft217.png">',
        18: '<img src="ft218.png">',
        19: 'Какие из следующих утверждений верны? 1) Существует три прямые, которые проходят через одну точку. 2) Боковые стороны любой трапеции равны. 3) Сумма углов равнобедренного треугольника равна 180 градусам. <b> В ответ запишите номера выбраных утверждений без пробелов, запятых и других доролнительных смволов.'
    },
    3: {
        5: '<img src="ft305.png">',
        6: '<img src="ft306.png">',
        7: '<img src="ft307.png">',
        8: '<img src="ft308.png">',
        9: '<img src="ft309.png">',
        10: '<img src="ft310.png">',
        11: '<img src="ft311.png">',
        12: '<img src="ft312.png">',
        13: '<img src="ft313.png">',
        14: '<img src="ft314.png">',
        15: '<img src="ft315.png">',
        16: '<img src="ft316.png">',
        17: '<img src="ft317.png">',
        18: '<img src="ft318.png">',
        19: '<img src="ft319.png">'
    }
};

/* ================= БАЗА ОТВЕТОВ ================= */

const ANSWERS = {
    1: {
        5: "2430",
        6: "-7.2",
        7: "1",
        8: "0.4",
        9: "0",
        10: "0.8",
        11: "2",
        12: "850",
        13: "4",
        14: "30",
        15: "65",
        16: "20",
        17: "31",
        18: "2.5",
        19: "23"
    },
    2: {
        5: "1860",
        6: "17.1",
        7: "3",
        8: "8",
        9: "-9.5",
        10: "0.08",
        11: "312",
        12: "4",
        13: "1",
        14: "13.6",
        15: "0.35",
        16: "11",
        17: "56",
        18: "9",
        19: "13"
    },
    3: {
        5: "89",
        6: "20",
        7: "3",
        8: "2970",
        9: "-0,6",
        10: "0,2",
        11: "312",
        12: "2448",
        13: "1",
        14: "324",
        15: "42",
        16: "0,5",
        17: "23",
        18: "24",
        19: "12"
    }
};

/* ================= ЭЛЕМЕНТЫ ================= */

const variantEl = document.getElementById("variant");
const numberEl = document.getElementById("number");
const body = document.getElementById("task-body");
const input = document.getElementById("answer");
const result = document.getElementById("result");
const series = document.getElementById("series");
const checkBtn = document.getElementById("check");

/* ================= СОСТОЯНИЕ ================= */

let streak = 0;
let currentVariant;
let currentNumber;

/* ================= ФУНКЦИИ ================= */

function randomTask() {
    // вариант меняется КАЖДЫЙ РАЗ
    currentVariant = Math.floor(Math.random() * (3 - 1 + 1)) + 1;

    const numbers = Object.keys(TASKS[currentVariant]);
    currentNumber = numbers[Math.floor(Math.random() * numbers.length)];

    variantEl.innerText = currentVariant;
    numberEl.innerText = currentNumber;
    body.innerHTML = TASKS[currentVariant][currentNumber];

    input.value = "";
    result.innerText = "";
}

checkBtn.addEventListener("click", () => {
    const user = input.value.trim().replace(',', '.');
    const right = ANSWERS[currentVariant][currentNumber];

    if (user === right) {
        streak++;
        result.innerText = "Верно ✅";
    } else {
        streak = 0;
        result.innerText = "Неверно ❌";
    }

    series.innerText = `Серия: ${streak}`;

    if (streak >= 10) {
        window.location.href = "win.html";
        return;
    }

    randomTask();
});

/* ================= СТАРТ ================= */

randomTask();