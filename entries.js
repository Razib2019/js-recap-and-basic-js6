const employee = {
  name: "Raja Rani",
  designation: "QA",
  salary: 200000,
  experience: 1,
  age: 22,
};

const keys = Object.keys(employee);
const values = Object.values(employee);
const entries = Object.entries(employee);
// Object.freeze(employee);
employee.salary = employee.salary + 5000;
employee.location = "Dhaka";
console.log(keys);
console.log(values);
console.log(entries);
delete employee.age;
console.log(employee);
