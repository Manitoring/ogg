'use strict ';

let var2 = document.querySelector(".var2");

//Номера

const va = document.querySelector(".var1");

let nom1 = document.querySelector(".ft01z");
let nom01 = document.querySelector(".ft02z");

let nom2 = document.querySelector(".z2z");

let nom3 = document.querySelector(".z3z");

let nom4 = document.querySelector(".z4z");

let nom5 = document.querySelector(".ft05z");

let nom6 = document.querySelector(".ft06z");

let nom7 = document.querySelector(".ft07z");

let nom8 = document.querySelector(".ft08z");

let nom9 = document.querySelector(".ft09z");

let nom10 = document.querySelector(".ft10z");

let nom11 = document.querySelector(".ft11z");

let nom12 = document.querySelector(".ft12z");

let nom13 = document.querySelector(".ft13z");

let nom14 = document.querySelector(".z14z");

let nom15 = document.querySelector(".ft15z");

let nom16 = document.querySelector(".ft16z");

let nom17 = document.querySelector(".ft17z");
let nom117 = document.querySelector(".z17z");

let nom18 = document.querySelector(".ft18z");

let nom19 = document.querySelector(".z19z");

let nom20 = document.querySelector(".ft20z");

let nom21 = document.querySelector(".ft21z");

let nom22 = document.querySelector(".ft22z");

let nom23 = document.querySelector(".ft23z");

let nom24 = document.querySelector(".ft24z");

let nom25 = document.querySelector(".ft25z");


function resetCheck() {
    const inputs = document.querySelectorAll("input[type='text']");

    inputs.forEach(input => {
        input.style.border = "";
    });

    document.querySelectorAll(".right-answer").forEach(el => el.remove());
}
//смена Варианта
let lastNumber = 1;
let isFirstClick = true;

var2.addEventListener('click', function(event) {
    resetCheck();



    let namvar;

    if (isFirstClick) {
        // Первый клик - гарантируем, что не 1
        namvar = 2; // Или Math.floor(Math.random() * 1 + 2) для всегда 2
        isFirstClick = false;
    } else {

        do {
            namvar = Math.floor(Math.random() * (3 - 1 + 1)) + 1; // 1 или 2
        } while (namvar === lastNumber);
    }

    lastNumber = namvar;
    console.log(namvar);


    if (namvar == 1) {


        //Первый Вариант

        va.innerHTML = "<h2 class='var1'>Вариант 1</h2>";
        nom1.innerHTML = "<img src='ft01.png' class='ft01'>";
        nom01.innerHTML = '<img src="ft02.png" class="ft02">';
        nom2.innerHTML = ' <p class="z2">Сколько миллиметров состовляет высота боковины шиины, имеющий маркировку 165/65/R14</p>'
        nom3.innerHTML = ' <p class="z3">Найдите диаметр колеса автомобиля, выходящего с завода. Ответ дайте в миллиметрах</p>';
        nom4.innerHTML = '<p class="z4">На сколько миллиметров увеличится диаметр колеса, если заменить колёса, установленные на заводе с шинами 185/50/R50</p>';
        nom5.innerHTML = '<img src="ft05.png" class="ft05">';
        nom6.innerHTML = '<img src="ft6.png" class="ft06">';
        nom7.innerHTML = '<img src="ft07.png" class="ft07">';
        nom8.innerHTML = '<img src="ft08.png" class="ft08">';
        nom9.innerHTML = '<img src="ft09.png" class="ft09">';
        nom10.innerHTML = '<img src="ft10.png" class="ft10">';
        nom11.innerHTML = '<img src="ft11.png" class="ft11">';
        nom12.innerHTML = '<img src="ft12.png" class="ft12">';
        nom13.innerHTML = '<img src="ft13.png" class="ft13">';
        nom14.innerHTML = '<p class="z14">Водитель автомобиля начал торможение. За секунду после начала торможения автомобиль проехал 15 м, а за каждую следующую секунду он проезжал на 3 метра меньше, чем за предыдущую. Сколько метров автомобтль прошёл до полной остановки</p>';
        nom15.innerHTML = '<img src="ft15.png" class="ft15">';
        nom16.innerHTML = '<img src="ft16.png" class="ft16">';
        nom17.innerHTML = '<img src="ft17.png" class="ft17">';
        nom117.innerHTML = '<p class="z17">Острый угол ромба равен 62 градусам. Сколько грудусов состовляет угол между стороной и меньшей диагональю ромба?</p>';
        nom18.innerHTML = '<img src="ft18.png" class="ft18">';
        nom19.innerHTML = '<p class="z19">Какие из следующих утверждений являются истинными высказываниями? 1: У любой трапеции боковые стороны равны. 2: Через любую точку, лежащую вне окружности, можно провести две касательные к этой окружности. 3: Сумма углов выпуклого четырехугольника равна 360 градусам. В ответ запишите номера выбранных утверждений без пробелов, запятых и других допол - нительных символов.</p>';
        nom20.innerHTML = '<img src="ft20.png" class="ft20">';
        nom21.innerHTML = '<img src="ft21.png" class="ft21">';
        nom22.innerHTML = '<img src="ft22.png" class="ft22">';
        nom23.innerHTML = '<img src="ft23.png" class="ft23">';
        nom24.innerHTML = '<img src="ft24.png" class="ft24">';
        nom25.innerHTML = '<img src="ft25.png" class="ft25">';


    }
    if (namvar == 3) {

        //Третий Вариант

        va.innerHTML = "<h2 class='var1'>Вариант 3</h2>";
        nom5.innerHTML = "<img src ='ft305.png' class='ft05'>";
        nom1.innerHTML = "<img src='ft301.png' class=ft01>";
        nom01.innerHTML = "<img src='ft3001.png' class='ft02'>";
        nom2.innerHTML = "<p class='z2'>Найдите общую длину развёртки коробки вместе с припуском на слейку. Ширина припуска равна 6 см. Ответ дайте в сантиметрах</p>";
        nom3.innerHTML = "<img src ='ft303.png' class='z3'>"
        nom4.innerHTML = "<img src ='ft304.png' class='z4'>";
        nom6.innerHTML = "<img src ='ft306.png' class='ft06'>";
        nom7.innerHTML = "<img src='ft307.png' class='ft07'>";
        nom8.innerHTML = "<img src='ft308.png' class='ft08'";
        nom9.innerHTML = "<img src ='ft309.png' class='ft09'>";
        nom10.innerHTML = "<img src ='ft310.png' class='ft10'>";
        nom11.innerHTML = "<img src='ft311.png' class='ft11'>";
        nom12.innerHTML = "<img src='ft312.png' class='ft12'>";
        nom13.innerHTML = "<img src='ft313.png' class='ft13'>";
        nom14.innerHTML = "<img src ='ft314.png' class='z14'>";
        nom15.innerHTML = "<img src='ft315.png' class='ft15'>";
        nom16.innerHTML = "<img src='ft316.png' class='ft16'>";
        nom17.innerHTML = "";
        nom117.innerHTML = "<img src='ft317.png' class='z17'>";
        nom18.innerHTML = "<img src='ft318.png' class='ft18'>";
        nom19.innerHTML = "<img src ='ft319.png' class='z19'>";
        nom20.innerHTML = "<img src='ft320.png' class='ft20'>";
        nom21.innerHTML = "<img src='ft321.png' class='ft21'>";
        nom22.innerHTML = "<img src='ft322.png' class='ft22'>";
        nom23.innerHTML = "<img src='ft323.png' class='ft23'>";
        nom24.innerHTML = "<img src='ft324.png' class='ft24'>";
        nom25.innerHTML = "<img src='ft325.png' class='ft25'>";
    }

    if (namvar == 2) {

        //Второй Вариант

        va.innerHTML = "<h2 class='var1'>Вариант 2</h2>";
        nom5.innerHTML = "<img src ='ft205.png' class='ft05'>";
        nom1.innerHTML = "<img src='ft201.png' class=ft01>";
        nom01.innerHTML = "<img src='ft2001.png' class='ft02'>";
        nom2.innerHTML = "<p class='z2'>Сколько километров проедут Володя с дедушкой от деревни Сосенки до села Кленовое, если они поедут по шоссе через деревню Жуки?</p>";
        nom3.innerHTML = "<p class='z3'>Найдите расстояние от деревни Ёлочки до села Кленовое по прямой. Ответ дайте в километрах</p>"
        nom4.innerHTML = "<p class='z4'>Сколько минут затратят на дорогу из деревни Ёлочки в село Кленовое Володя с дедушкой, если они поедут сначала по шоссе, а затем свернут в деревне Сосенки на грунтовую дорогу, которая проходит мимо пруда?</p>";
        nom5.innerHTML = "<img src='ft205.png' class='ft05'>";
        nom6.innerHTML = "<p class='ft06'>Найдите значение выражения 9,3 + 7,8</p>";
        nom7.innerHTML = "<img src='ft207.png' class='ft07'>";
        nom8.innerHTML = "<img src='ft208.png' class='ft08'";
        nom8.innerHTML = "<img src='ft208.png' class='ft08'>";
        nom9.innerHTML = "<p class='ft09'>Найдите корень уравнения 2(x+11)=3</p>";
        nom10.innerHTML = "<p class='ft10'>Найдите вероятность того, что сумма двух последних цифр случайного телефонного номера равна 7.</p>";
        nom11.innerHTML = "<img src='ft211.png' class='ft11'>";
        nom12.innerHTML = "<img src='ft212.png' class='ft12'>";
        nom13.innerHTML = "<img src='ft213.png' class='ft13'>";
        nom14.innerHTML = "<p class='z14'>Поезд начал движение от станции. За первую секунду состав сдвинулся на 1 м, а каждую следующую секунду он проходит на 0,2 м больше, чем в предыдущую. Сколько метров состав прошел за первые 8 секунд движения?</p>";
        nom15.innerHTML = "<img src='ft215.png' class='ft15'>";
        nom16.innerHTML = "<img src='ft216.png' class='ft16'>";
        nom17.innerHTML = "";
        nom117.innerHTML = "<img src='ft217.png' class='z17'>";
        nom18.innerHTML = "<img src='ft218.png' class='ft18'>";
        nom19.innerHTML = "<p class='z19'>Какие из следующих утверждений верны? <b> 1) Существует три прямые, которые проходят через одну точку. <b> 2) Боковые стороны любой трапеции равны. <b> 3) Сумма углов равнобедренного треугольника равна 180 градусам. <b> В ответ запишите номера выбраных утверждений без пробелов, запятых и других доролнительных смволов.</p>";
        nom20.innerHTML = "<img src='ft220.png' class='ft20'>";
        nom21.innerHTML = "<img src='ft221.png' class='ft21'>";
        nom22.innerHTML = "<img src='ft222.png' class='ft22'>";
        nom23.innerHTML = "<img src='ft223.png' class='ft23'>";
        nom24.innerHTML = "<img src='ft224.png' class='ft24'>";
        nom25.innerHTML = "<img src='ft225.png' class='ft25'>";
    }
});

let pr = document.querySelector(".prz");

let ot1 = document.querySelector(".ot1z");
let ot2 = document.querySelector(".ot2z");
let ot3 = document.querySelector(".ot3z");
let ot4 = document.querySelector(".ot4z");
let ot5 = document.querySelector(".ot5z");
let ot6 = document.querySelector(".ot6z");
let ot7 = document.querySelector(".ot7z");
let ot8 = document.querySelector(".ot8z");
let ot9 = document.querySelector(".ot9z");
let ot10 = document.querySelector(".ot10z");
let ot11 = document.querySelector(".ot11z");
let ot12 = document.querySelector(".ot12z");
let ot13 = document.querySelector(".ot13z");
let ot14 = document.querySelector(".ot14z");
let ot15 = document.querySelector(".ot15z");
let ot16 = document.querySelector(".ot16z");
let ot17 = document.querySelector(".ot17z");
let ot18 = document.querySelector(".ot18z");
let ot19 = document.querySelector(".ot19z");

/* ===== БАЗА ОТВЕТОВ ДЛЯ ПРОВЕРКИ ===== */
const ANSWERS = {
    1: {
        1: "165",
        2: "100,75",
        3: "634,5",
        4: "37",
        5: "2430",
        6: "-7,2",
        7: "1",
        8: "0,4",
        9: "0",
        10: "0,8",
        11: "2",
        12: "850",
        13: "4",
        14: "30",
        15: "65",
        16: "20",
        17: "31",
        18: "2,5",
        19: "23"
    },
    2: {
        1: "243",
        2: "64",
        3: "71,6",
        4: "90",
        5: "1860",
        6: "17,1",
        7: "3",
        8: "8",
        9: "-9,5",
        10: "0,08",
        11: "312",
        12: "4",
        13: "1",
        14: "13,6",
        15: "0,35",
        16: "11",
        17: "56",
        18: "9",
        19: "13"
    },
    3: {
        1: "3765",
        2: "122",
        3: "21,216",
        4: "190,3",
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

/* ===== ПРОВЕРКА ПО КНОПКЕ "ПРОВЕРИТЬ" ===== */
document.querySelector(".prz").addEventListener("click", () => {

    for (let i = 1; i <= 19; i++) {
        const input = document.querySelector(".ot" + i);
        if (!input) continue;

        const parent = input.parentElement;

        // удаляем старый ответ
        const old = parent.querySelector(".right-answer");
        if (old) old.remove();

        const userAnswer = input.value.trim();
        const rightAnswer = ANSWERS[lastNumber][i];

        if (userAnswer === rightAnswer) {
            input.style.border = "3px solid limegreen";
        } else {
            input.style.border = "3px solid red";

            const hint = document.createElement("div");
            hint.className = "right-answer";
            hint.textContent = "Правильный ответ: " + rightAnswer;
            hint.style.color = "#ffb3b3";
            hint.style.marginTop = "5px";

            parent.appendChild(hint);
        }
    }
});