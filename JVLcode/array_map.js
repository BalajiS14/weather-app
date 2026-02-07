let students = [
  { name: "Ram", marks: 80 },
  { name: "Sam", marks: 90 }
];

let names = students.map(student => student.name);

console.log(names); // ["Ram", "Sam"]