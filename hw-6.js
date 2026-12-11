// Задание 1
console.log('js'.toUpperCase());

// Задание 2
function filterByPrefix(strings, prefix) {
  const normalizedPrefix = prefix.toLowerCase();
  return strings.filter((string) => (
    string.toLowerCase().startsWith(normalizedPrefix)
  ));
}

console.log(filterByPrefix(['JavaScript', 'java', 'Python'], 'Ja'));

// Задание 3
const roundedNumber = 32.58884;
console.log(Math.floor(roundedNumber));
console.log(Math.ceil(roundedNumber));
console.log(Math.round(roundedNumber));

// Задание 4
console.log(Math.min(52, 53, 49, 77, 21, 32));
console.log(Math.max(52, 53, 49, 77, 21, 32));

// Задание 5
function printRandomFromOneToTen() {
  console.log(Math.floor(Math.random() * 10) + 1);
}

printRandomFromOneToTen();

// Задание 6
function getRandomArray(number) {
  const length = Math.floor(number / 2);
  const result = [];

  for (let i = 0; i < length; i++) {
    result.push(Math.floor(Math.random() * (number + 1)));
  }

  return result;
}

console.log(getRandomArray(10));

// Задание 7
function getRandomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(getRandomInRange(20, 30));

// Задание 8
console.log(new Date());

// Задание 9
const currentDate = new Date();
currentDate.setDate(currentDate.getDate() + 73);
console.log(currentDate);

// Задание 10
function formatDate(date) {
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ];
  const weekdays = [
    'воскресенье', 'понедельник', 'вторник', 'среда',
    'четверг', 'пятница', 'суббота',
  ];
  const pad = (number) => String(number).padStart(2, '0');

  const datePart = `Дата: ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} `
    + `— это ${weekdays[date.getDay()]}.`;
  const timePart = `Время: ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

  return `${datePart} ${timePart}`;
}

console.log(formatDate(new Date()));
