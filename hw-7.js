// Задание 1
const people = [
  { name: 'Глеб', age: 29 },
  { name: 'Анна', age: 17 },
  { name: 'Олег', age: 7 },
  { name: 'Оксана', age: 47 },
];

console.log(people.sort((firstPerson, secondPerson) => firstPerson.age - secondPerson.age));

// Задание 2
function isPositive(number) {
  return number > 0;
}

function isMale(person) {
  return person.gender === 'male';
}

function filter(array, ruleFunction) {
  const result = [];

  for (const item of array) {
    if (ruleFunction(item)) {
      result.push(item);
    }
  }

  return result;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleByGender = [
  { name: 'Глеб', gender: 'male' },
  { name: 'Анна', gender: 'female' },
  { name: 'Олег', gender: 'male' },
  { name: 'Оксана', gender: 'female' },
];

console.log(filter(peopleByGender, isMale));

// Задание 3
const dateInterval = setInterval(() => {
  console.log(new Date());
}, 3000);

setTimeout(() => {
  clearInterval(dateInterval);
  console.log('30 секунд прошло');
}, 30000);

// Задание 4
{
  function delayForSecond(callback) {
    setTimeout(callback, 1000);
  }

  delayForSecond(() => {
    console.log('Привет, Глеб!');
  });
}

// Задание 5
{
  function delayForSecond(callback) {
    setTimeout(() => {
      console.log('Прошла одна секунда');
      if (callback) {
        callback();
      }
    }, 1000);
  }

  function sayHi(name) {
    console.log(`Привет, ${name}!`);
  }

  delayForSecond(() => sayHi('Глеб'));
}
