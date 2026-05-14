"use strict";
console.log("Підключено JavaScript для Практичної роботи №3");

// ==========================================
// БЛОК 1: Приклади з методички (Завдання 2 та 3)
// ==========================================

// 2.1 Об’єктний літерал
const car = {
    brand: "Toyota",
    year: 2020,
    displayInfo() {
        console.log(`Автомобіль: ${this.brand}, Рік: ${this.year}`);
    }
};
car.displayInfo();

// 3.1 Функція-конструктор та прототип
function Person(name, age) {
    this.name = name;
    this.age = age;
}
Person.prototype.greet = function() {
    console.log(`Привіт, я ${this.name} і мені ${this.age} років.`);
};
const person1 = new Person("Олена", 28);
person1.greet();

// 3.2 ES6 класи та наслідування
class Student extends Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    displayInfo() {
        console.log(`Студент: ${this.name}, Вік: ${this.age}, Оцінка: ${this.grade}`);
    }
}
const student1 = new Student("Андрій", 22, "A");
student1.displayInfo();


// ==========================================
// БЛОК 2: Самостійні завдання (4.1 та 4.2)
// ==========================================

// --- Завдання 4.1: Бібліотека користувачів ---
class LibraryUser {
    constructor(name, age, profession) {
        this.name = name;
        this.age = age;
        this.profession = profession;
    }
    display() {
        return `Користувач: ${this.name}, Вік: ${this.age}, Професія: ${this.profession}`;
    }
}

class Admin extends LibraryUser {
    constructor(name, age, profession, role) {
        super(name, age, profession);
        this.role = role;
    }
    display() {
        return `АДМІН: ${this.name}, Вік: ${this.age}, Професія: ${this.profession}, Роль: ${this.role}`;
    }
}

function runUserLibrary() {
    let name = prompt("Введіть ім'я користувача:");
    let ageStr = prompt("Введіть вік:");
    let age = Number(ageStr);

    // Валідація
    if (isNaN(age) || age <= 0) {
        alert("Помилка: вік має бути числом більшим за 0!");
        return;
    }

    let profession = prompt("Введіть професію:");
    let isAdmin = confirm("Цей користувач є адміністратором?");

    let userObj;
    if (isAdmin) {
        let role = prompt("Введіть роль адміна (наприклад, 'Головний'):");
        userObj = new Admin(name, age, profession, role);
    } else {
        userObj = new LibraryUser(name, age, profession);
    }

    alert(userObj.display());
    console.log(userObj);
}

// --- Завдання 4.2: Власний проєкт ООП (CS2 гравці) ---
/* ПРИМІТКА ЩОДО ПАРАДИГМ (як вимагається в завданні):
   - Інкапсуляція реалізована через гетери/сетери та умовну приватність (префікс _).
   - Наслідування реалізовано через extends.
   - Поліморфізм реалізовано через перевизначення методу showStats().
   - АБСТРАКЦІЯ: JavaScript не підтримує абстрактні класи або інтерфейси на рівні мови нативно.
*/

class CS2Player {
    constructor(nickname, hoursPlayed) {
        this.nickname = nickname;
        this._hoursPlayed = hoursPlayed;
    }

    get hoursPlayed() {
        return this._hoursPlayed;
    }
    set hoursPlayed(val) {
        if (val >= 0) this._hoursPlayed = val;
    }

    showStats() {
        return `Гравець ${this.nickname} награв ${this._hoursPlayed} годин.`;
    }
}

class CS2ProPlayer extends CS2Player {
    constructor(nickname, hoursPlayed, team) {
        super(nickname, hoursPlayed);
        this.team = team;
    }

    showStats() {
        return `Кіберспортсмен ${this.nickname} (Команда: ${this.team}) награв ${this.hoursPlayed} годин на Faceit/Major.`;
    }
}

function runCS2Project() {
    let nick = prompt("Введіть нікнейм гравця CS2:");
    let hours = Number(prompt("Скільки годин награно?"));
    let isPro = confirm("Це кіберспортсмен?");

    let player;
    if (isPro) {
        let team = prompt("Введіть назву команди (наприклад, NAVI):");
        player = new CS2ProPlayer(nick, hours, team);
    } else {
        player = new CS2Player(nick, hours);
    }

    alert(player.showStats());
    console.log("Дані гравця:", player);
}

function runLiveDemo() {
    const server = {
        name: "Kyiv Public",
        ping: 15,
        showPing() {
            console.log(`Пінг на сервері ${this.name} становить ${this.ping} мс`);
            alert(`Пінг на сервері ${this.name} становить ${this.ping} мс`);
        }
    };

    let savedContext = server.showPing.bind(server);
    savedContext();
}