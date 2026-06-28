// Получим доступ к элементам блока круга
let radiusInputCircle = document.querySelector("#r-circle");
let butCircle = document.querySelector("#btn-circle");
//получим доступ для вывода результата площади круга
let resultCircle = document.querySelector("#result-circle");
//получим доступ к меню выбора фигуры
let select = document.querySelector("#figure");
//получим доступ ко всему блоку круга
let blockCircle = document.querySelector(".blockCircle");
//получим доступ ко всему блоку треугольника
let blockTriangle = document.querySelector(".blockTriangle");
//получим доступ к полю ввода высоты треугольника
let heightTriangle = document.querySelector("#h-triangle");
//получим доступ к полю ввода основания треугольника
let baseTriangle = document.querySelector("#a-triangle");
//получим доступ к кнопке расчета прощади треугольника
let butTriangle = document.querySelector("#btn-triangle");
//Поле вывода результата площади треугольника
let resultTriangle = document.querySelector("#result-triangle");

/* Обработка выпадающего меню========================================================================== */
//подписываемся на событие change так ка это изменение значения элемента
select.addEventListener("change", () => {
  //опишем случай когда выбран круг
  if (select.value === "1") {
    //при таком выборе
    blockCircle.classList.remove("none");
    blockTriangle.classList.add("none");
  } else if (select.value === "2") {
    blockCircle.classList.add("none");
    blockTriangle.classList.remove("none");
  }
});
/* ==================================================================================================== */

/* Обработка круга ==================================================================================== */
//зададим сначала как постоянную неизменяемую величину pi
const pi = Math.PI;
//создадим класс круг
class Circle {
  //создадим конструктор с переменными для нахождения площади, S=pi*r**2
  constructor(r) {
    //принимаем радиус в качестве параметра
    this.r = r;
  }
  //метод для нахождения площади круга
  square() {
    return pi * this.r ** 2;
  }
}

//обработаем нажатие на кнопку расчета площади круга
butCircle.addEventListener("click", () => {
  let r = +radiusInputCircle.value;
  let circle = new Circle(r);
  resultCircle.textContent = "Площадь: " + circle.square();
  radiusInputCircle.value = "";
}); /* ======================================================================================== */

/* Обработка треугольника===================================================================== */
//созадим класс треугольника
class Triangle {
  //создадим конструктор с переменными для нахождения площади треугольника S=1/2*h*a
  constructor(a, h) {
    this.a = a;
    this.h = h;
  }
  //добавим метод для нахождения площади треугольника
  squareTriangle() {
    return (1 / 2) * this.a * this.h;
  }
}

//Обработаем нажатие кнопки расчета площади
butTriangle.addEventListener("click", () => {
  //зададим величину для хранения высоты треугольника
  let h = +heightTriangle.value;
  //зазадим величину для хранения основания треугольника
  let a = +baseTriangle.value;

  let triangle = new Triangle(a, h);

  resultTriangle.textContent = "Площадь: " + triangle.squareTriangle();

  heightTriangle.value = "";

  baseTriangle.value = "";
});
/* =========================================================================================== */
