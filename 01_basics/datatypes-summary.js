//# primitve (call by value) fetched from memory as a copy and changes in the copy
// 7 types : string, number , boolean , null, undefined, symbol, BigInt

// refernce type (non primitive) reference is allocated in memory
// array, objects, function // array and object return function type and function as object function; 
// JS is dynamically typed language 
// const score = 100
// const scoreValue = 100.3 // number not float 
// let userEmail; // undefined 
// null typeof results are object
const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId);
//const bigNumber = 23456656678987654334567n

const heros = ['shaktiman','nagraj','doga']
let myObj = {
    name: "samar",
    age:  22 ,

}
const myFunction = function(){
    console.log("hello world");
}
console.log(typeof bigNumber);
console.log(typeof anotherId);
// document https://262.ecma-international.org/5.1/#sec-11.4.3