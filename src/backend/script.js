function chooseMathSymbols(){

    let select = document.getElementById("operator");
    
    let value = select.value
    
    let input1 = document.getElementById("num1")
    let input2 = document.getElementById("num2")
    let resultEnd = document.getElementById("result")
    
    let number1 = parseFloat(input1.value);
    let number2 = parseFloat(input2.value);

    let result;

    if (value === "+"){
        result = add(number1,number2)
    } 
    if (value === "-"){
        result = subtract(number1,number2)
    }
    if (value === "*"){
        result = multiple(number1,number2)
    }
    if (value === "/"){
        result = divide(number1,number2)
    }

    resultEnd.textContent = result 

}

function add(number1, number2){

    let resultAdd = number1 + number2

    return resultAdd
}

function subtract(number1,number2){

    let resultSub = number1 - number2

    return resultSub

}

function multiple(number1,number2){

    let resultMul = number1 * number2

    return resultMul

}

function divide(number1,number2){

    let resultDiv = number1 / number2

    return resultDiv

}