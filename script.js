console.log("connected in calculator")

let display = document.getElementById("display")

function press(value) {
    display.value += value
}

function calculate() {
    display.value = eval(display.value)
}

function clearDisplay() {
    display.value = ""
}

if( 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceW.js')
        .then(() => console.log("SW registered"))
        .catch(err => console.log("SW failed", err))
}