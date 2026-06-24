// Получим доступ к кнопке открытия формы оформления заказа
let btnDesign = document.querySelector("#btn-design");
// Получим доступ к форме оформления заказа
let form = document.querySelector("form");
// Получим кнопку закрытия формы «X»
let closeBtn = document.querySelector(".close");
// Получим доступ к кнопке отправки данных заказа
let placeOrder = document.querySelector("#placeOrder");
// Получим доступ ко всем полям ввода на форме через querySelectorAll
let inputs = document.querySelectorAll(".orderForm input, .orderForm textarea");
// Получим доступ к фону модального окна
let modalBackdrop = document.querySelector("#modal-backdrop");

// Функция открытия модального окна
function openModal() {
  modalBackdrop.style.display = "flex";
}

// Функция закрытия модального окна
function closeModal() {
  modalBackdrop.style.display = "none";
}

// Обработаем нажатие на кнопку «Оформление заказа»
btnDesign.addEventListener("click", openModal);

// Обработаем нажатие на крестик — закрытие формы
closeBtn.addEventListener("click", closeModal);

// Обработаем нажатие на кнопку «Оформление заказа» внутри формы
placeOrder.addEventListener("click", function (event) {
  // Предотвратим стандартное поведение кнопки (перезагрузку страницы)
  event.preventDefault();
  // Пройдём по каждому полю ввода методом forEach
  inputs.forEach(function (field) {
    // Выводим в консоль только поля ввода, без кнопки submit
    if (field.type !== "submit") {
      console.log(field.placeholder + ":", field.value);
    }
  });
});

// Закроем модальное окно при клике по затемнённому фону
modalBackdrop.addEventListener("click", function (event) {
  // Проверяем, что клик был именно по фону, а не по форме
  if (event.target === modalBackdrop) {
    closeModal();
  }
});
