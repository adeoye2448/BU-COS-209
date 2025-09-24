export const greeting  = "Hello ";

export function greet(name){
    console.log(`${greeting}${name}`);
}

export default class MyClass{
    constructor(){
        this.message = "This is a class";
    }
}