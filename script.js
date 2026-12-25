const display = document.getElementById('display');

function addValue(v){
    display.value += v;
}

function clearDispay(){
    display.value = "";
}

function deleteNumber(d){
   display.value = display.value.slice(0, -1);
}

function claculetor(){
    display.value = eval(display.value);
}