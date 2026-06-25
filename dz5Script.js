let start = document.querySelector("#start"); // кнопка старта получение
let game = document.querySelector("#game"); // игровое поле получение
let time = document.querySelector("#time"); // время игры получение
let timeHeader = document.querySelector("#time-header"); // заголовок времени получение
let resultHeader = document.querySelector("#result-header"); // заголовок результата получение
let result = document.querySelector("#result"); // результат получение
let gameTime = document.querySelector("#game-time"); // время игры получение
let score = 0; // счётчик квадратов (очков)
let isGameStarted = false; // флаг начала игры


start.addEventListener("click", startGame); // обработчик клика на кнопку старта
game.addEventListener("click", handlBoxClick); // обработчик клика на игровое поле

gameTime.addEventListener("input", segGameTime); // обработчик изменения времени игры





function startGame() { // функция старта игры
    score = 0; // сброс счётчика квадратов (очков)
    timeHeader.classList.remove("hide"); // удаление класса hide на заголовок времени для показа заголовка времени
    resultHeader.classList.add("hide"); // добавление класса hide на заголовок результата для скрытия заголовка результата
    segGameTime();
    gameTime.setAttribute("disabled", "true");
    isGameStarted = true;
    start.classList.add("hide"); // добавление класса hide на кнопку старта для скрытия кнопки
    game.style.background = "#FFF"; // установка цвета фона игрового поля
    let interval = setInterval(function () { // установка интервала для обновления времени игры
        let t = time.textContent; // получение времени игры
        if (t <= 0) { // если время игры равно 0
            clearInterval(interval); // очистка интервала


            endgame();
        } else {
            time.textContent = (t - 0.1).toFixed(1);
        }
    }, 100); // установка интервала для обновления времени игры
    renderBox(); // вызов функции отрисовки блока
}

function segGameTime() {
    let tm = +gameTime.value; // преобразование значения времени игры в число
    time.textContent = tm.toFixed(1); // установка времени игры в заголовок времени
    timeHeader.classList.remove("hide"); // удаление класса hide на заголовок времени для показа заголовка времени
    resultHeader.classList.add("hide"); // добавление класса hide на заголовок результата для скрытия заголовка результата
}



function endgame() {
    isGameStarted = false;
    result.textContent = score; // установка результата в заголовок результата
    start.classList.remove("hide"); // удаление класса hide на кнопку старта для показа кнопки старта
    game.innerHTML = ""; // очистка игрового поля
    game.style.background = "#9be8fb"; // установка цвета фона игрового поля
    timeHeader.classList.add("hide"); // удаление класса hide на заголовок времени для показа заголовка времени
    resultHeader.classList.remove("hide"); // удаление класса hide на заголовок результата для показа заголовка результата
    gameTime.removeAttribute("disabled"); // удаление атрибута disabled на поле времени игры

}


function getRandom(min, max) { // функция получения случайного числа
    return Math.floor(Math.random() * (max - min) + min); // возвращаем случайное число
}



function renderBox() { // функция отрисовки блока
    game.innerHTML = ""; // очистка игрового поля
    let box = document.createElement("div"); // создание элемента div
    let boxSize = getRandom(30, 100); // получение случайного размера блока
    let gameSize = game.getBoundingClientRect(); // получение размера игрового поля
    let maxTop = gameSize.height - boxSize; // получение максимальной верхней позиции блока
    let maxLeft = gameSize.width - boxSize; // получение максимальной левой позиции блока

    box.style.width = box.style.height = boxSize + "px"; // установка ширины и высоты блока
    box.style.background = blockColor(); // установка случайного цвета блока
    box.style.position = "absolute"; // установка позиции блока
    box.style.left = getRandom(0, maxLeft) + "px"; // установка левой позиции блока
    box.style.top = getRandom(0, maxTop) + "px"; // установка верхней позиции блока
    box.style.cursor = "pointer"; // установка курсора блока
    box.setAttribute("data-box", "true"); // установка атрибута data-box на блок



    game.insertAdjacentElement("afterbegin", box); // добавление блока в игровое поле
}

function handlBoxClick(event) { // функция обработки клика на блоке
    if (!isGameStarted) { // если игра не начата
        return; // если игра не начата, выходим из функции
    }
    if (event.target.dataset.box) { // если кликнули на блок
        score++; // увеличение счётчика квадратов (очков)
        renderBox();    // вызов функции отрисовки блока      
    }
}
//Создадим функцию изменения цвета блока при нажатии
function blockColor() {
    //в данной функции будет выводится каждый раз новый цвет через rgb()
    //создадим 3 переменные для каждого значения
    let a = getRandom(0, 256);
    let b = getRandom(0, 256);
    let c = getRandom(0, 256);
    //выведем произвольное получение цвета
    return  `rgb(${a}, ${b}, ${c})` 
}