const employee = {
  name: "Raja Rani",
  designation: "QA",
  salary: 200000,
  experience: 1,
  age: 22,
};
// Object.freeze(employee);
Object.seal(employee);
employee.salary = employee.salary + 5000;
employee.location = "Dhaka";
delete employee.age;
console.log(employee);
