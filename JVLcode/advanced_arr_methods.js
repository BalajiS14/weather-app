const arr=[1,2,[3,4]];

console.log(arr.flat());

//flat map
const arr1=["hello world","how r u"];
const words=arr1.flatMap(arr1=>arr1.split(" "));

console.log(words);

//find methods


const nums=[10,20,30,40,50];

console.log(nums.findIndex(n=> n==10));

//every method

const score=[80,85,90];

console.log(score.every(s=> s>=50));

//includes
const fruits=["apple","banana","grapes"];
console.log(fruits.includes("cherry"));
