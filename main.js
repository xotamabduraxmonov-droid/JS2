
var age = +prompt('Сколько вам лет?')

if(age <= 18) {
    alert('Вам нужно учиться');
}else if(age <= 50) {
    alert('Вам нужно работать')
}else if(age <= 59) {
    alert('Вам скоро на пенсию');
}else if(age <= 100) {
    alert('Вы пенонер');
}else {
    alert('Что-то пошло не так');
}

var hours = +prompt('Введите время в цифрах')

switch (hours) {
    case 0:
        alert('0 часов ночи')
        break
    case 1:
        alert('1 час ночи')
        break
    case 2:
        alert('2 часа ночи')
        break
    case 3:
        alert('3 часа ночи')
        break
    case 4:
        alert('4 часа ночи')
        break
    case 5:
        alert('5 часов ночи')
        break
    case 6:
        alert('6 часов ночи')
        break
    case 7:
        alert('7 часов утра')
        break
    case 8:
        alert('8 часов утра')
        break
    case 9:
        alert('9 часов утра')
        break
    case 10:
        alert('10 часов утра')
        break
    case 11:
        alert('11 часов дня')
        break
    case 12:
        alert('12 часов дня')
        break
    case 13:
        alert('час дня')
        break
    case 14:
        alert('2 часа дня')
        break
    case 15:
        alert('3 часа дня')
        break
    case 16:
        alert('4 часа дня')
        break
    case 17:
        alert('5 часов дня')
        break
    case 18:
        alert('6 часов вечера')
        break
    case 19:
        alert('7 часов вечера')
        break
    case 20:
        alert('8 часов вечера')
        break
    case 21:
        alert('9 часов вечера')
        break
    case 22:
        alert('10 часов вечера')
        break
    case 23:
        alert('11 часов вечера')
        break
    default:
        alert('Такого часа нет')
}

var a = +prompt("Введите первое число:");
var b = +prompt("Введите второе число:");
var c = +prompt("Введите третье число:");


var middle;

if ((a > b && a < c) || (a > c && a < b)) {
    middle = a;
}if ((b > c && b < a) || (b > a && b < c)) {
    middle = b;
}if ((c > a && c < b) || (c > b && c < a)) {
    middle = c;
}else {
    alert('Не получилось определить среднее число')
}

alert("Среднее число: " + middle);
