//получим доступ к кнопке загрузки списка выполненных задач и сразу обработаем клик по кнопке с вызовом функции...
document.querySelector("#loadTask").addEventListener("click", load);
//создание функции, которая вызывается при нажатии на кнопку и укажем что функция будет асинхрпонной async.
async function load() {
    //обработаем загрузку в блоке try
    try{
        //сначала положим в переменную url адрес json с задачами
        let url = 'https://jsonplaceholder.typicode.com/todos'
        //сохраним ответ ответ запроса в переменную response
        let response = await fetch(url);
        /* преобразуем ответ с сервера изjson в обычный массив JS */
        let answer = await response.json();
        /* По преобразованным в массив данным пройдемся методом map и выведем только выполненные задачи  */
        let completed = answer.map(function(item){
            //чтобы вывести только выполненные задачи, давим условие if
            if(item.completed === true){
                //при выполнении условия добавляется строка с номером пользователя, номером задачи и ее названием
                return  "Пользователь: " + item.userId + " " + "Выполнил задачу № " + item.id + " " + "(" + item.title + ")" + "<br>";
            }
        })
        //выведем в div todoList результат работы метода map
        document.querySelector(".todoList").innerHTML = completed.join("");
    } catch (error) { //в блоке catch обработаем ошибку и выведем ее в консоль
        console.error("Ошибка при загрузке:", error);      
    }    
}

