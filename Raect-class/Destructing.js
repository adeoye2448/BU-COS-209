// ARRAY DESTRUCTURING

const colors = ['red', 'green', 'blue']

const [fColor, sColor, tColor] = colors;
console.log(fColor);
console.log(sColor);
console.log(tColor);


// OBJECT DESTRUCTURING

const person = {
    name: "dave",
    age: 40,
    city: "New York"
};

const { name, age, city } = person;

console.log(name);
console.log(age);