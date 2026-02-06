/*
const numbers = [87, 8, 5, 91];
console.log(numbers);
console.log(...numbers);
*/

/*
const max = Math.max(254, 25, 14, 235, 854, 987);
console.log(max);
*/

/*
const max = Math.max(...numbers);
console.log(max);
*/

/*
const first = [1, 2, 3, 4, 5];
const second = first;
second.push(6);
console.log(first);
*/

/*
const first = [1, 2, 3, 4, 5];
const second = [...first];
const third = [0, ...first, 97, 45, 12];
second.push(6);
console.log(first);
console.log(second);
console.log(third);
*/

const person = { name: "Khalid", age: 25 };
const employee = { designation: "dev", ...person };
console.log(employee);
