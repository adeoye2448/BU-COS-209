// it allows you to expand an array into single elements or make a copy of an array

//                          PRINTING OUT PLANE  VALUES FROM AN ARRAY USING SPREAD OPERATOR.
const numbers = [1,2,3];
console.log(...numbers);

//                          USING SSPREAD OPERATOR ON ARRAY

// const numbers = [1,2,3];
// const logNumbers = [...numbers]  // output: 1,2,3
// console.log(logNumbers);


//                          MERGING TWO ARRAYS USING SPREAD OPERATOR
const arr1 = [1,2,3];
const arr2 = [4,5,6];
const comb = [...arr1, ...arr2];
console.log(comb);

//                          FUCTION ARGUMENT USING SPREAD OPERATOR
const num = [1,2,3,4];
const sum = (a, b, c, d) => a + b + c + d;
console.log(sum(...num));