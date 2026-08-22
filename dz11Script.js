let list = document.querySelector("#list"); //получаем доступ к списку статей
let butNew = document.querySelector("button"); //получаем доступ к кнопке
let title = document.querySelector("#title"); //получаем доступ к строке заголовка
let currentList = document.querySelector("#currentList"); //получение доступа к тексту статьи

//по заданию: сначала восстанавливаем и сохраняем textarea,
//чтобы ошибка в списке статей не ломала сохранение текста
currentList.value = localStorage.getItem("note") || "";

currentList.addEventListener("input", function () {
  localStorage.setItem("note", currentList.value);
});

/* берём статьи из хранилища; если их ещё нет — берём пустой массив,
иначе notes будет null и forEach остановит весь скрипт */
let notes = JSON.parse(localStorage.getItem("notes")) || [];

/* теперь добавим статьи которые были сохранены в хранилище
Для этого к массиву notes применим метод forEach (notes - массив).
метод к каждой записи применяется функцию по текущему объекту item, т.е.
добавление на страницу (+=) список статей в цикле */
notes.forEach(function (item) {
  list.innerHTML += `<h4>${item.title}</h4><p>${item.text}</p>`;
});

butNew.addEventListener("click", addList); //нажатие на кнопку — создание новой статьи

function addList() {
  //сделаем проверку пусты ли строки заголовка и поле текста статьи
  if (title.value.trim() === "" || currentList.value.trim() === "") {
    //покажем уведомление еслли какое то поле пустое
    alert("Заполните информацию!");
  } else {
    //если поля не пустые добавим в массив notes в виде: заголовок, статья
    notes.push({
      title: title.value,
      text: currentList.value,
    });

    //добавляем статью на страницу
    list.innerHTML += `<h4>${title.value}</h4><p>${currentList.value}</p>`;

    saveToStorage(); //сохраняем список статей
  }
}

//сохранение массива статей в хранилище
function saveToStorage() {
  localStorage.setItem("notes", JSON.stringify(notes));
}
