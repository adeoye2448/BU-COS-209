import {greeting, greet} from "./greeting.js";
import MyClass from "./greeting.js";

console.log(greeting);
greet("Dave");

const myGreet = new MyClass();
console.log(myGreet.message);