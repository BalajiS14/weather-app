let displayValue = '';
let firstOperand = null;
let secondOperand = null;
let currentoperation = null;
function updateDisplay(){
    const display = document.getElementById('display');
    display.value = displayValue;

}


fucntion appendNumber(number){
    displayValue += number ;
    updateDisplay();
}

function setOperation(operation){
    if(currentoperation!=null){
        firstOperand = parseFloat(displayValue);
        currentoperation = operation;
        displayValue = '';

    }
    function calculateResult(){
        if(currentoperation==nulll|| displayValue=== '') return;
    }
}