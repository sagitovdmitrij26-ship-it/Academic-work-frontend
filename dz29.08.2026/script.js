//сначала нужно получить данные с сервера
let request = new XMLHttpRequest();
/* получим данные методом "GET" */
request.open("GET", "goods.json");
/* отправляем запрос*/
request.send();
/* Получим контейнер для списка товаров */
let res = document.querySelector("#goods");
//создадим переменную для хранения списка товаров
let items;
//повешаем  обработчик события на request потому что это и есть запрос на сервер
request.addEventListener("load", () => {
    /* Сделаем проверку данные с сервера пришли с кодом 200 или нет */
    if (request.status === 200) {
        /* при успешной загрузке данных с сервера положим их в переменную items и преобразуем из JSON в объект */
        items = JSON.parse(request.response);
        
        /* получим данные на экране/ Пройдемся по элементам методом forEach */
        items.forEach(item => {
            res.innerHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <img src="${item.image}" alt="${item.name}">
                <div>${item.price.new || item.price}</div>
                <div>${item.ratingRevievs}</div>                
            </div>
            `;
        })

    }
})
/* получим доступ к выпадающему списку и обработаем выбор пользователя */
const sortSel = document.querySelector("#sort");
/* Повешаем обработчик change на выпадающем списке */
sortSel.addEventListener("change", () => {
    /* Проверим, если пользователь выбрал сортировку по отзывам то вызовем функцию sortByRatingAndReviews */
    if (sortSel.value === "2") {
        sortByRatingAndReviews(items);
    }
    /* Проверим, если пользователь выбрал сортировку по цене то вызовем функцию sortByPrice */
    if (sortSel.value === "1") {
        sortByPrice(items);
    }

})

/* ==========================Напишем функцию сортировки по рейтингу и отзывам======================================== */
function sortByRatingAndReviews(arr) {
    /* получим копию массива, положив ее в новую переменную путем преобразования JSON в строку методом stringify */
    const temp = JSON.parse(JSON.stringify(arr));
    /* Пробежимся по всем количества рейтинга методом forEach и отсортируем по убыванию */
    temp.forEach(item => {
        /* У каждой карточки будем сравнивать количества отзывов поэтому воспользуемся шаблонным выражением для всей строки, откинув лишние символы */
        item.ratingRevievs = +item.ratingRevievs.replace(/\D/g, "");
    })
    /* отсортируем по убыванию количество отзывов */
    temp.sort((a, b) => a.ratingRevievs > b.ratingRevievs ? 1 : -1);
    /* очистим контейнер для списка товаров */
    res.innerHTML = "";
    /* Создадим массив с падежами слова "отзывов" */
    let masRub = ["рублей", "рубль", "рубля"];
    /* Создадим массив с падежами слова "отзывов" */
    let masRev = ["отзывов", "отзыв", "отзыва"];
    /* пробежимся по отсортированному массиву и выведем данные на экран */
    temp.forEach(item => {
        /* Из цены берём только число, слово «руб» из JSON не выводим */
        let priceNum = +(item.price.new || item.price).toString().replace(/\D/g, "");
        res.innerHTML += `
        <div class="card">
            <h3>${item.name}</h3>
            <img src="${item.image}" alt="${item.name}">
            <div>${priceNum} ${getCorrectWord(priceNum)(masRub)}</div>
            <div>${item.ratingRevievs} ${getCorrectWord(item.ratingRevievs)(masRev)}</div>                
        </div>
        `;
    })
}
/* ==========================Напишем функцию сортировки по цене товара======================================== */
function sortByPrice(arr) {
    /* получим копию массива, положив ее в новую переменную путем преобразования JSON в строку методом stringify */
    const temp = JSON.parse(JSON.stringify(arr));
    /* пробежимся по все цена и рассмотрим случаи если цена прихотдит в виде строки будет одно шаблонное выражение,
    если цена приходит в виде объекта из 2х видов цен то выберем новую цену и запишем для нее шаблонное выражение */
    temp.forEach(item => {
        if (typeof item.price === "string") {
            item.price = +item.price.replace(/\D/g, "");

        } else {
            item.price = +item.price.new.replace(/\D/g, "");
        }
    })
    /* отсортируем по возрастанию цены */
    temp.sort((a, b) => a.price > b.price ? 1 : -1);
    /* Очистим список карточек товара */
    res.innerHTML = "";
    /* Создадим массив с падежами слова "отзывов" */
    let masRub = ["рублей", "рубль", "рубля"];
    /* Создадим массив с падежами слова "отзывов" */
    let masRev = ["отзывов", "отзыв", "отзыва"];
    /* пробежимся по отсортированному массиву и выведем данные на экран */
    temp.forEach(item => {
        /* Из отзывов берём только число, слово «отзывов» из JSON не выводим */
        let numReviews = +(item.ratingRevievs).toString().replace(/\D/g, "");
        res.innerHTML += `
        <div class="card">
            <h3>${item.name}</h3>
            <img src="${item.image}" alt="${item.name}">
            <div>${item.price} ${getCorrectWord(item.price)(masRub)}</div>
            <div>${numReviews} ${getCorrectWord(numReviews)(masRev)}</div>                
        </div>
        `;
    })
}

/* ==========================Напишем функцию для указания правильного падежа слова после цифры======================================== */


function getCorrectWord(num) {
    let n = num % 10;
    let m = num % 100;
    let chislo = n == 1 && m != 11 ? 1 : n <= n && n <= 4 && !(12 <= m && m <= 14) ? 2 : 0
    return arr => arr[chislo];
}