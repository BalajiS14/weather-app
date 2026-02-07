const arr=[1,2,3,4,5,6,7,8,9];
const doubled = arr.filter(n=> n%2 !==0);
console.log(doubled);
const arr2=[1,2,3,4,8];
const doubled2=arr2.map(n=> n*2);
console.log(doubled2);
//Nested and Flated arrays
const nested = [1,[2,[3]]];
const flat = nested.flat(4);
console.log(flat);