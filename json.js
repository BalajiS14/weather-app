
//JSON - Javascript Object Notation


let user ={
    name:'goms',
    age:23,
    salary:10000,

}
console.log(JSON.stringify(user));


let user1 = '{"name":"goms","age":23}';

console.log(JSON.parse(user1))