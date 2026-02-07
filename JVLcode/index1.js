
//convert object to json form
const person = {
  name: "Spongebob",
  age: 30,
  isEmployed: true
};

const jsonData = JSON.stringify(person);

console.log(jsonData);


//convert array of objects to json 

const people = [
  { name: "Spongebob", age: 30, isEmployed: true },
  { name: "Patrick", age: 30, isEmployed: true }
];

const jsonData1 = JSON.stringify(people);

console.log(jsonData);


//convert json to object

const jsonString = '{"name":"Spongebob","age":30,"isEmployed":true}';

const obj = JSON.parse(jsonString);

console.log(obj.name); // Spongebob
