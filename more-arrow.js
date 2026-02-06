// const getTex = (amount, taxRate) => (amount * taxRate) / 100;
// const add = (p, q) => p + q;

/* Single parameter
const getSquare = (x) => x * x;
console.log(getSquare(8));
*/

/* Single parameter
const getHalf = (num) => num / 2;
console.log(getHalf(18));
*/

/* Single parameter
const firstElement = (nums) => nums[2];
console.log(firstElement([9, 5, 3, 4]));
*/

/* Single parameter
const logIt = () => console.log(78);
console.log(logIt());
*/

// Anonymous Function
// document.getElementById("").addEventListener("click", () => {});

// Anonymous Function
// document.getElementById("btn-click").addEventListener("click", (event) => {});

/* This binding (this is dynamic)
function normal() {
console.log(this);
}

normal();
*/

/* This binding (this is lexical)
const arrow = () => {
console.log(this);
};

arrow();
*/

/* This binding (practical example)
const person = {
name: "Alex",
greet: function () {
setTimeout(function () {
console.log(this.name);
}, 1000);
},
};

person.greet();
*/

/* This binding (practical example)
const person = {
name: "Alex",
greet: function () {
setTimeout(() => {
console.log(this.name);
}, 1000);
},
};

person.greet();
*/

/*Has own arguments
function sum() {
console.log(arguments);
}

sum(1, 2, 3);
*/

/*No arguments
const sum = () => {
console.log(arguments);
};

sum(1, 2, 3);
*/

// const sum = (...args) => console.log(args);

/*Can be use with new
function Person(name) {
this.name = name;
}

const p = new Person("Alex");
*/

/* Can not be used with new
const Person = (name) => {
  this.name = name;
};

new Person("Alex");
*/

/*Has a Prototype
function A() {
  console.log(A.prototype);
}
*/

/*No Prototype
const A = () => {};
console.log(A.prototype); 
 */
