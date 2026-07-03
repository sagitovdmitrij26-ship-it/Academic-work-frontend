//создание класса Worker
class Worker {
    //использование метода constructor для объявления свойств, которые будут установлены при инициализации класса 
  constructor(name, surname, rate, days) {
    //1-е свойство создаваемого объета - имя!
    this._name = name;
    //2-е свойство создаваемого объета - Фамилия!
    this._surname = surname;
    //3-е свойство создаваемого объета - ставка!
    this._rate = rate;
    //4-е свойство создаваемого объета - количество отработанных дней!
    this._days = days;
  }
  //используем геттер так как нужно просто получить свойство
  get name() {
    return this._name;
  }
  //используем геттер так как нужно просто получить свойство
  get surname() {
    return this._surname;
  }
  //используем геттер так как нужно просто получить полное имя
  get getFullName() {
    return this._surname + " " + this._name;
  }
  //используем геттер так как нужно просто получить свойство
  get rate() {
    return this._rate;
  }
  //используем геттер так как нужно просто получить свойство
  get days() {
    return this._days;
  }
}

//напишем новый класс Boss и определим его дочерним относительно worker словом extends
class Boss extends Worker {
  constructor(name, surname, rate, days, workers) {
    //Используем super, так как нужно вызвать конструктор родителя, т.е. worker
    super(name, surname, rate, days);
    //добавим новое свойство - количество работников
    this._workers = workers;
  }
  //используем геттер так как нужно просто получить свойство
  get workers() {
    return this._workers;
  }
  //вычисление зарплаты умножением ставки на количество дней и на количества работников
  getSalary() {
    return this._rate * this._days * this._workers;
  }
}

const boss = new Boss("Иван", "Иванов", 10, 31, 10);
console.log(boss.name);
console.log(boss.surname);
console.log(boss.getFullName);
console.log(boss.rate);
console.log(boss.days);
console.log(boss.workers);
console.log(boss.getSalary());
