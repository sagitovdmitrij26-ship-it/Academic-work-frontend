/* вызовем окно уведомлений при окончании игры */
/* Смысл игры следующий: сверху экрана на подобии тетриса будет падать в произвольном порядке произведение двух чисел (например произведение
2х4 в таюблице умножения на 2). Снизу поля будет ряд с числами, где будут правильные ответы.
Нужно будет поставить кубик сверху падающий на правильнеый ответ */

const multipButtons = document.querySelector("#multiplicationTableButton");
const root = document.querySelector("#root"); //Получение контейнера root в JS

/*=========================================1.создадим класс view для отображения холста на экране======================================*/
//===================================================================================================================================
class view {
  //2.напишем конструктор, имеющий element, width, height, row, col
  constructor(element, width, height, rows, columns) {
    //root = element, width = 320, height = 640, row = 100, col = 100
    this.element = element; // сохранили контейнер #root в обьект view
    this.width = width; // ширина игрового поля (canvas);
    this.height = height; //высота игрового поля (canvas);

    this.canvas = document.createElement("canvas"); //создаем элемент canvas для добавления его на страницу
    this.canvas.width = this.width; //устанавливаем ширину canvas
    this.canvas.height = this.height; //устанавливаем высоту canvas
    this.ctx = this.canvas.getContext("2d"); //задаем контекст canvas с именем свойства ctx

    this.blockWidth = this.width / columns; //рассчитываем ширину одного блока (ячейки) игры в px.
    this.blockHeight = this.height / rows; //рассчитываем высоту одного блока (ячейки) игры в px.

    this.element.append(this.canvas); // добавляем на страницу игровое поле (canvas)
  }

  renderEndScreen({ mistakes }) {
    this.clearField();
    this.ctx.fillStyle = "#333";
    this.ctx.fillRect(0, 0, this.width, this.height);
    this.ctx.fillStyle = "white";
    this.ctx.font = "24px Arial";
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    this.ctx.fillText("Игра окончена", this.width / 2, this.height / 2 - 30);
    this.ctx.fillText(
      `Ошибок: ${mistakes}`,
      this.width / 2,
      this.height / 2 + 20,
    );
  }

  /* 10. Напишем основной метод, который вызывает остальные методы дял работы игры=======================================================  */
  //метод будет вызываться снаружи и вызывать методы, которые вызываются внутри view
  render(state) {
    this.clearField(); //вызов метода очистки игрового поля внутри render(state)
    //так как canvas не определяет № колоки переведем в px
    const x = state.pieceX * this.blockWidth; //начало падения кубика 4 * 60px = 240px (4-колонка, 60px - размер кубика)
    const y = state.pieceY * this.blockHeight; // начало падения кубика в вертикали 0 * 30px = 0
    this.renderBlock(
      x,
      y,
      this.blockWidth,
      this.blockHeight,
      "orange",
    ); /* вызов метода рисования кубика сверху
    с параметрами x (начало по горизонтали), у (начало по вертикали), this.blockWidth - ширина, this.blockHeight-высота,  "orange"-цвет кубика*/
    this.renderText(
      //вызов метода рисования текста на падающем кубике:
      /* state.text - что изображено,  x + this.blockWidth / 2 - расположение текста по горизонтали, y + this.blockHeight / 2 + 7 
      - расположение текста по вертикали. Расположение по центру кубика*/
      state.text,
      x + this.blockWidth / 2,
      y + this.blockHeight / 2 + 7,
    );
    //метод рисующий правильные ответы в ряду с аргументом state.bottomAnswer
    this.renderBotAns(state.bottomAnswer, state.answerColumn);
  }

  /*6. напишем метод создания одного блока, падающего сверху с примером=================================================================== */
  renderBlock(x, y, width, height, color) {
    //рисуем на canvas
    this.ctx.fillStyle = color; //цвет блока
    this.ctx.strokeStyle = "black"; //рамка блока
    this.ctx.lineWidth = 1; //толщина рамки блока

    this.ctx.fillRect(x, y, width, height); //рисование блока, на котором будет произведение
    this.ctx.strokeRect(x, y, width, height); // рисование рамки блока по размеру блока
  }
  /* 7. Необходимо создать метод очистки поля перед новой игрой=========================================================================== */
  clearField() {
    //метод очистки поле Canvas
    this.ctx.clearRect(0, 0, this.width, this.height);
  }
  /* 8. Создание метода для отображения текста примера на кубике========================================================================== */
  renderText(text, x, y) {
    this.ctx.fillStyle = "black"; //задание цвета текста
    this.ctx.font = "20px Arial"; //размер шрифта и шрифт
    this.ctx.textAlign = "center"; //расположение текста в центре блока
    this.ctx.fillText(text, x, y); //размещение текста
  }
  /* 9. Отрисуем ряд снизу игрового поля с правильными ответами=========================================================================== */
  renderBotAns(bottomAnswer, answerColumn) {
    /* расположим нижний ряд на предпоследней строке (зададим в переменную) */
    const row = 18;
    /* Теперь необходимо воспользоваться массивом, который формируется в методе createMultif() класса Game, чтобы сформировать ячейки
в нижней части игрового поля с числами, изображенными на них. */
    //Воспользуемся циклом for, что перебора колонок canvas-а.
    for (let colum = 0; colum < bottomAnswer.length; colum++) {
      const row = answerColumn.includes(colum) ? 19 : 18;
      //Берем число из массива чисел по индексу
      const num = bottomAnswer[colum];
      //рассчитаем координаты для всех блоков по координате x.
      const x = colum * this.blockWidth; //умножаем индекс числа из массива ширину одного блока
      const y = row * this.blockHeight; //аналогично считаем расположение блока по вертикали
      //рисуем блоки например зеленого цвета
      this.renderBlock(x, y, this.blockWidth, this.blockHeight, "green");
      //Разместим цифры в блоках
      this.renderText(
        num,
        x + this.blockWidth / 2,
        y + this.blockHeight / 2 + 7,
      );
      /* Здесь num - число, определенное в цикле
      x + this.blockWidth / 2 - так как х - координата верхнего края, то к х прибовляем половину размера блока для нахождения середина блока
      y + this.blockHeight / 2 + 7 - логика такая же, только +7 для выравнивания по вертикали из за размера текста*/
    }
  }
}

/*=================================================3.создадим класс Game - логику игры==================================================*/
//====================================================================================================================================
//создадим контейнер для уведомления
const notificationWindow = document.createElement("div");
notificationWindow.classList.add("notificationWindow"); //добавим класс уведомлению чтобы добавить стилей в CSS
notificationWindow.textContent = ""; //добавление текста в зависимости от того, что произошло
notificationWindow.style.display = "none"; // скроем по умолчанию уведомление

class Game {
  answerColumn = [];

  constructor() {
    this.score = 0;
    this.mistakes = 0;
    this.isGameOver = false;
    this.createMultif();
    this.createNewWork();
  }

  resetResult() {
    this.score = 0;
    this.mistakes = 0;
  }
  //метод для получения объекта с данными  для метода render во view (render(state))
  getState() {
    return {
      //сначала в объекте получим нижний ряд
      bottomAnswer: this.bottomAnswer,
      //получим в объекте текст на падающем кубике
      text: this.text,
      //получим в объекте правильный ответ
      answer: this.answer,
      //получим в объекте начальное положение падающего кубика по горизонтали (задано в createNewWork())
      pieceX: this.pieceX,
      //получим в объекте начальное положение падающего кубика по вертикали (задано в createNewWork())
      pieceY: this.pieceY,
      answerColumn: this.answerColumn,
      //отобразим холичество очков
      score: this.score,
      //отобразим количество ошибок
      mistakes: this.mistakes,
    };
  }
  updateMistakes() {
    if (this.bottomAnswer[this.pieceX] !== this.answer) {
      this.mistakes += 1;
    }
  }

  endGame() {
    this.isGameOver = true;
    controller.stop();
    gameView.renderEndScreen({ mistakes: this.mistakes });
    root.style.display = "block";
    gameView.canvas.style.display = "block";
    multipButtons.style.display = "grid";
    notificationWindow.style.display = "block";
    notificationWindow.textContent = `Игра окончена! Ошибок: ${this.mistakes}`;
    setTimeout(() => {
      notificationWindow.style.display = "none";
    }, 3000);
  }

  /*4. метод создания новой игры  ================================================================================*/
  createMultif() {
    this.remainingB = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //Массив чисел для второго множителя
    this.a = Math.floor(
      Math.random() * 9 + 2,
    ); /* первый множитель a. Будет изменяться от 2 до 10. Активная таблица умножения
     Math.random() - произвольное число от 0 до 0.999
     * 9 - получить число от 0 до 8.999
     Math.floor() - округляем вниз
     + 2 - сдвиг на 2 чтобы получить 2, 3, 4, 5, 6, 7, 8, 9, 10*/
    this.bottomAnswer = []; //пустой массив для  чисел внизу игрового поля
    /* Цикл for, чтобы случайно генерировать второй множитель i от 1 до 10 */
    for (let i = 1; i <= 10; i++) {
      this.bottomAnswer.push(this.a * i); //добавление в массив для ответов снизу поля.
    }
  }
  /*5. теперь создадим метод для создания нового падающего кубика сверху страницы ==============================*/
  createNewWork() {
    if (this.remainingB.length === 0) {
      //если массив с числами будет пустой
      this.endGame(); //игра заканчивается
      return;
    }

    const index = Math.floor(Math.random() * this.remainingB.length);
    this.b = this.remainingB[index]; // только выбираем число, не удаляем

    /* В таком случае правильный ответ будет расчитываться следующим образом */
    this.answer = this.a * this.b; // например a=2 * (0.2 * 10 + 1) = 2 * 3 = 6
    /* Строка которая будет изображена на падающем кубике */
    this.text = `${this.a}*${this.b}`;

    //зададим в какой колонке будет начинать падать кубик с примером
    this.pieceX = 4; //колонка 4 потмоу что середина
    //зададим в какой строке начинается движение кубика
    this.pieceY = 0; //строка 0 (начало сверху игрового поля)
  }
  /* метод движения вниз по стрелке вниз  ================================================================================*/
  moveIsDown() {
    this.pieceY++;
    this.hasCollution();
  }
  /* метод движения влево по стрелке влево  ================================================================================*/
  moveIsLeft() {
    this.pieceX--;
    this.hasCollution();
  }
  /* метод движения вправо по стрелке вправо  ================================================================================*/
  moveIsRight() {
    this.pieceX++;
    this.hasCollution();
  }
  /* метод для проверки столкновения со стенками игрового поля ================================================================================*/
  hasCollution() {
    // сначала рассмотрим случаи столкновения слева и справа на поле
    if (this.pieceX < 0) {
      //Если кубик смещается на колонку меньшую 0 (влево) то он остается в начале слева
      this.pieceX = 0;
    }
    if (this.pieceX > 9) {
      //Если кубик смещается на колонку большую 10 (вправо) то он остается в начале справа на 9 колонке
      this.pieceX = 9;
    }
    /* Рассмотри случай правильного положения падающего кубика при дохождения им до 18 строки */
    if (this.pieceY >= 18) {
      const isCorrect = this.bottomAnswer[this.pieceX] === this.answer;

      if (isCorrect) {
        const index = this.remainingB.indexOf(this.b);
        if (index != -1) {
          this.remainingB.splice(index, 1);
        }
        this.score += 1;
        this.answerColumn.push(this.pieceX);
        notificationWindow.style.display = "block";
        notificationWindow.textContent = "Верно!!!";
      } else {
        this.mistakes += 1;
        notificationWindow.style.display = "block";
        notificationWindow.textContent = "Ошибка!!!";
      }

      setTimeout(() => {
        notificationWindow.style.display = "none";
      }, 1500);

      this.createNewWork();
      this.pieceY = 0;
    }
  }
  /* метод открытия того варианта умножения в зависимости от кнопки которую нажал пользователь================================================= */
  startTable(k) {
    this.isGameOver = false;
    this.a = k;
    this.bottomAnswer = [];
    for (let i = 1; i <= 10; i++) {
      this.bottomAnswer.push(this.a * i);
    }
    this.remainingB = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    this.answerColumn = [];
    this.resetResult();
    this.createNewWork();
  }
}

/* ====================================================================================================================================================== */
/* Создание класса controller (пауза, падение, движение, таймер) */
class Controller {
  constructor(game, gameView) {
    this.game = game;
    this.gameView = gameView;
    this.fallTimer = null;
    this.isPaused = false;
    this.fallSpeed = 500;
  }

  startAutoFall() {
    this.stopAutoFall();
    this.fallTimer = setInterval(() => {
      if (this.game.isGameOver || this.isPaused) {
        if (this.game.isGameOver) this.stop();
        return;
      }
      this.game.moveIsDown();
      if (!this.game.isGameOver) {
        this.gameView.render(this.game.getState());
      } else {
        this.stop();
      }
    }, this.fallSpeed);
  }

  stopAutoFall() {
    if (this.fallTimer) {
      clearInterval(this.fallTimer);
      this.fallTimer = null;
    }
  }

  stop() {
    this.isPaused = false;
    this.stopAutoFall();
  }

  startGame(tableNumber) {
    this.stop();
    multipButtons.style.display = "none";
    root.style.display = "block";
    this.gameView.canvas.style.display = "block";
    notificationWindow.style.display = "none";
    this.game.startTable(tableNumber);
    this.gameView.render(this.game.getState());
    this.startAutoFall();
  }
}

const gameView = new view(root, 600, 600, 20, 10);
const game = new Game();
const controller = new Controller(game, gameView);
document.querySelector("section").appendChild(notificationWindow);

/* назначим клавишам движение блока */
document.addEventListener("keydown", (event) => {
  if (game.isGameOver) return;

  switch (event.key) {
    case "ArrowDown":
      game.moveIsDown();
      if (!game.isGameOver) gameView.render(game.getState());
      break;
    case "ArrowLeft":
      game.moveIsLeft();
      if (!game.isGameOver) gameView.render(game.getState());
      break;
    case "ArrowRight":
      game.moveIsRight();
      if (!game.isGameOver) gameView.render(game.getState());
      break;
  }
});

gameView.render(game.getState()); //вызывает метод render из класса view с параметрами метода getState() из класса game

//Чтобы избежать путаницы в методах составим список необходимых методов по порядку в классе логики  game и классе отрисовки view.
/* остановились на создании getState() и render(state)
 12 шаг - создадим в Game метод для движения блока сверху вниз moveIsDown()*/

/* остановился на создании методов движения вниз влево и вправо (171, 153, 157, 161 строки). Следующим этапом нужно рассмотреть случаи столкновения со стенками поля игрового
 и дохождения до низу для проверки результата. Добавить фоновое изображение для игрового поля.  */

/* 22.07.2026 написал метод hasCollution(). */

/* 24.07.2026.
Сделаем в HTML контейнер для кнопок с выбор множителя для таблицы умножения. Затем получим контейнер
в коде JS чтобы в цикле назначит имя кнопки */

//напишем цикл for для
for (let i = 1; i <= 10; i++) {
  // в цикле создадим кнопки с множителями от 1 до 10.
  //создадим переменную для создания кнопки
  const btnMult = document.createElement("button");
  //Сделаем отображение текста на кнопках в цикле
  btnMult.textContent = `* ${i}`;
  //чтобы задать стили кнопкам задам класс программно
  btnMult.classList.add("multiplicTableBtn");
  //добавим кнопки на страницу
  multipButtons.appendChild(btnMult);

  //навешаем обработчик клика на каждую кнопку
  btnMult.addEventListener("click", () => {
    controller.startGame(i);
  });
}
multipButtons.style.display = "grid";
root.style.display = "none";

/*
1. нужно создать чтобы кнопки с множителем были при открытии страницы и при нажатии начиналась новая игра с выбранной таблицей. 
2. после окончания игры нужн опоказать сколько ошибок было и опять вывести меню с выбором таблицы  */
