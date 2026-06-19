//this is just basic operators in javascript, in function and object form
//operators in function form
function sum(a, b) {
    a += 1; //assignment op
    return a + b;
}

function subtract(a, b) {
    b -= 1; //assignment op
    return a - b;
}

function multiply(a, b) {
    a *= 2; //assignment operator
    return a * b;
}

function divide(a, b) {
    return b !== 0 ? a / b : null;
}

//operators in object form
const operators = {
    sum: sum,
    subtract: subtract,
    multiply: multiply,
    divide: divide
};

console.log(operators.sum(1, 4));
console.log(operators.subtract(5, 1));
console.log(operators.multiply(2, 3));
console.log(operators.divide(10, 2));
console.log(operators.divide(10, 0));