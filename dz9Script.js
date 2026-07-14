//получим canvas программно
let canvas = document.querySelector("#dzCanvas");
//получим контекст рисования (2D)
let ctx = canvas.getContext("2d");
//Изобразим полный круг
ctx.beginPath(); //начало нового пути
ctx.arc(350, 350, 200, 0, Math.PI * 2); //параметры круга(центр по оси Х, центр по оси У,)
ctx.strokeStyle = "black"; //цвет кунтура
ctx.stroke(); //изображение контура
//изобразим левый глаз
ctx.beginPath(); //начало пути
ctx.arc(270, 300, 30, 0, Math.PI * 2); //координаты полного круга для глаза
ctx.fillStyle = "gray";
ctx.strokeStyle = "black"; //цвет кунтура
ctx.stroke(); //изображение контура
ctx.fill();
//изобразим правый глаз
ctx.beginPath(); //начало пути
ctx.arc(430, 300, 30, 0, Math.PI * 2); //координаты полного круга для глаза
ctx.stroke(); //изображение контура
ctx.fill(); //закрасим глаз
//изобразим левый зрачок глаза
ctx.beginPath(); //начало пути
ctx.arc(280, 302, 15, 0, Math.PI * 2); //координаты полного круга для зрачка
ctx.stroke(); //изображение контура
ctx.fillStyle = "brown"; //цвет зрачка
ctx.fill(); //закрасим зрачок
//изобразим правый зрачок глаза
ctx.beginPath(); //начало пути
ctx.arc(420, 302, 15, 0, Math.PI * 2); //координаты полного круга для зрачка
ctx.stroke(); //изображение контура
ctx.fill(); //закрасим зрачок

// Рот: обрезка, зубы внутри, контур поверх
ctx.save(); //сохраняем текущее состояние контекста

ctx.beginPath(); //начало пути
ctx.arc(350, 370, 120, 0, Math.PI); //координаты полного круга для рта
ctx.closePath(); //замыкаем путь
ctx.clip(); //обрезаем область рта

ctx.fillStyle = "red"; //цвет рта
ctx.beginPath(); //начало пути
ctx.arc(350, 370, 120, 0, Math.PI); //координаты полного круга для рта
ctx.closePath(); //замыкаем путь
ctx.fill(); //закрасим рот

//изобразим зубы (видны только внутри рта)
let teethCount = 7; //количество зубов
let teethWidth = 35; //ширина зуба
let teethHeight = 55; //высота зуба
let startX = 350 - 120; //начальная точка для зубов
//в цикле создаем зубы
for (let i = 0; i < teethCount; i++) {
  ctx.fillStyle = "yellow"; //цвет зуба
  ctx.strokeStyle = "black"; //цвет контура зуба
  ctx.lineWidth = 3;
  ctx.fillRect(startX + i * teethWidth, 370, teethWidth, teethHeight); //закрасим зуб
  ctx.strokeRect(startX + i * teethWidth, 370, teethWidth, teethHeight); //изобразим контур зуба
}
//напишем еще один цикл для нижнего ряда зубов
for (let i = 0; i < teethCount; i++) {
  ctx.fillStyle = "yellow";
  ctx.strokeStyle = "black";
  ctx.lineWidth = 3;
  ctx.fillRect(startX + i * teethWidth, 440, teethWidth, teethHeight); //закрасим зуб
  ctx.strokeRect(startX + i * teethWidth, 440, teethWidth, teethHeight); //изобразим контур зуба
}

ctx.restore(); //восстанавливаем предыдущее состояние контекста

//контур рта поверх зубов
ctx.beginPath(); //начало пути
ctx.arc(350, 370, 120, 0, Math.PI); //координаты полного круга для рта
ctx.closePath(); //замыкаем путь
ctx.strokeStyle = "black"; //цвет контура рта
ctx.lineWidth = 2; //ширина контура рта
ctx.stroke(); //изобразим контур рта


