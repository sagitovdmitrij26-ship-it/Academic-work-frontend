//получим строку ввода рублей
let inputRub = document.getElementById('rub');
//получим строку ввода долларов
let inputUsd = document.getElementById('usd');
//получим строку ввода евро
let inputEur = document.getElementById('eur');
//добавим обработчик события на ввод в строку ввода рублей
inputRub.addEventListener('input', () => {
    //создание переменной, в которой храниться новый обьект запроса. (браузер обращается к серверу для получения данных)
    let request = new XMLHttpRequest();
    //настройка запроса. (GET - метод запроса, current.json - файл с данными)
    request.open('GET', 'current.json');
    //отправление запроса
    request.send();

    //добавим обработчик события "изменение состояния запроса"
    request.addEventListener("readystatechange", () => {
        //перед преобразованием рубли в доллары и евро проверим правильно ли пришли данные
        if (request.readyState === 4 && request.status === 200) {
            //преобразуем данные из Json 
            let data = JSON.parse(request.response);
            //пересчитаем данные  ввода пользователя из роублей в доллары и выведем 2 числа после запятой
            inputUsd.value = (inputRub.value / data.current.USD).toFixed(2);
            //пересчитаем данные  ввода пользователя из роублей в евро и выведем 2 числа после запятой
            inputEur.value = (inputRub.value / data.current.EUR).toFixed(2);
        }
    });
});
