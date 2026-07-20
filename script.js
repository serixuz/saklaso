'use strict';

// 1
let int1 = 70,
  int2 = 27;

const divide = function (a, b) {
  const result = a / b;

  return result.toFixed(3);
};

console.log(divide(int1, int2));

// 2
const fahrenheitToCelsius = function (f) {
  const celsius = (f - 32) / (9 / 5);
  return celsius;
};

console.log(fahrenheitToCelsius(120));

// 3
function include(str1, str2) {
  const result = str1.includes(str2);
  alert(result);
  return result;
}

console.log(include('hello', 'helo'));

// 4
const myPow = function (num, pow) {
  return num ** pow;
};

// 5
const multiplication = (x, y) => x * y;
