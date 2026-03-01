const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelcius = document.getElementById("toCelcius");
const result = document.getElementById("result");
let temp;

function convert(){
    if(toFahrenheit.checked){
        // Celsius to Fahrenheit
        temp = Number(textBox.value);
        temp = temp * 9/5 + 32;
        result.textContent = temp.toFixed(1) + "°F" ;
    }
    else if(toCelcius.checked){
        // Fahrenheit to Celsius
          temp = Number(textBox.value);
        temp = (temp - 32) * (5 / 9);
        result.textContent = temp.toFixed(1) + "°C" ;
    }
    else{
        result.textContent = "Please select a conversion option.";
    }
}