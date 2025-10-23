// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((a, index) => {
    console.log(`Value: ${a}, index: ${index}.`);
  });
};

const makePeopleHappy = (people) => {
  people.forEach((p) => {
    p.isHappy = true;
  });
};

const getEvenNumbers = (numbers) => {
  const evenNumbers = numbers.filter(number => number % 2 === 0);
  return evenNumbers;
};

const doubleEveryNumber = (numbers) => {
  const doubleNum = numbers.map(num => num * 2);
  return doubleNum;
};

const convertToBooleans = (values) => {
  const toBooleans = values.map(Boolean);
  return toBooleans;
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (let i = 0; i < array.length; i++) {
    callback(array[i]);
  }
};

const myMap = (array, transform) => {
  const newArray = [];
  for (let i = 0; i < array.length; i++) {
    newArray.push(transform(array[i]));
  }
  return newArray;
};

const myFilter = (array, test) => {
  const newArray = [];
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      newArray.push(array[i]);
    } else {
      continue;
    }
  }
  return newArray;
};

const myFind = (array, test) => {
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      return array[i];
    } else {
      continue;
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
