// Викторина
const quiz = [
  {
    question: 'Какой цвет небо?',
    options: ['1. Красный', '2. Синий', '3. Зеленый'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько дней в неделе?',
    options: ['1. Шесть', '2. Семь', '3. Восемь'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько у человека пальцев на одной руке?',
    options: ['1. Четыре', '2. Пять', '3. Шесть'],
    correctAnswer: 2,
  },
];

function runQuiz() {
  let correctAnswers = 0;

  for (const item of quiz) {
    const answer = prompt(`${item.question}\n${item.options.join('\n')}`);

    if (Number(answer) === item.correctAnswer) {
      correctAnswers++;
    }
  }

  alert(`Правильных ответов: ${correctAnswers}`);
}

const quizButton = document.getElementById('quiz-button');
if (quizButton) {
  quizButton.addEventListener('click', runQuiz);
}

// Задание 1
const numbersForStop = [1, 5, 4, 10, 0, 3];
for (let i = 0; i < numbersForStop.length; i++) {
  console.log(numbersForStop[i]);
  if (numbersForStop[i] === 10) {
    break;
  }
}

// Задание 2
const numbersForIndex = [1, 5, 4, 10, 0, 3];
console.log(numbersForIndex.indexOf(4));

// Задание 3
const numbersForJoin = [1, 3, 5, 10, 20];
console.log(numbersForJoin.join(' '));

// Задание 4
const twoDimensionalArray = [];
for (let i = 0; i < 3; i++) {
  const row = [];
  for (let j = 0; j < 3; j++) {
    row.push(1);
  }
  twoDimensionalArray.push(row);
}
console.log(twoDimensionalArray);

// Задание 5
const arrayForPush = [1, 1, 1];
arrayForPush.push(2, 2, 2);
console.log(arrayForPush);

// Задание 6
const mixedArray = [9, 8, 7, 'a', 6, 5];
mixedArray.sort((first, second) => {
  if (typeof first === 'number' && typeof second === 'number') {
    return first - second;
  }
  if (typeof first === 'number') {
    return -1;
  }
  return 1;
});
const filteredArray = mixedArray.filter((item) => item !== 'a');
console.log(filteredArray);

// Задание 7
const numbersToGuess = [9, 8, 7, 6, 5];
function runGuessGame() {
  const guessedNumber = Number(prompt('Угадайте число'));
  alert(numbersToGuess.includes(guessedNumber) ? 'Угадал' : 'Не угадал');
}

// Задание 8
let text = 'abcdef';
text = text.split('').reverse().join('');
console.log(text);

// Задание 9
const nestedArray = [[1, 2, 3], [4, 5, 6]];
console.log([...nestedArray[0], ...nestedArray[1]]);

// Задание 10
const neighboringNumbers = [2, 4, 7, 1, 9];
for (let i = 0; i < neighboringNumbers.length - 1; i++) {
  console.log(neighboringNumbers[i] + neighboringNumbers[i + 1]);
}

// Задание 11
function getSquaredArray(numbers) {
  return numbers.map((number) => number ** 2);
}

console.log(getSquaredArray([1, 2, 3, 4]));

// Задание 12
function getStringLengths(strings) {
  return strings.map((string) => string.length);
}

console.log(getStringLengths(['cat', 'book', 'JavaScript']));

// Задание 13
function getNegativeNumbers(numbers) {
  return numbers.filter((number) => number < 0);
}

console.log(getNegativeNumbers([1, -2, 3, -4, 0]));

// Задание 14
const randomNumbers = [];
for (let i = 0; i < 10; i++) {
  randomNumbers.push(Math.floor(Math.random() * 11));
}

const evenNumbers = randomNumbers.filter((number) => number % 2 === 0);
console.log(randomNumbers);
console.log(evenNumbers);

// Задание 15
const randomAverageNumbers = [];
for (let i = 0; i < 6; i++) {
  randomAverageNumbers.push(Math.floor(Math.random() * 10) + 1);
}

const average = randomAverageNumbers.reduce((sum, number) => sum + number, 0)
  / randomAverageNumbers.length;
console.log(randomAverageNumbers);
console.log(average);
