function setGreeting() {
    let now = new Date();//built in class in javascript
    console.log("I am printing time now: " + now.getHours());

    let hours = now.getHours();

    //Good morning - < 12
    //Good afternoon - 12 to 18
    //Good night - 18 to 24

    if (hours < 12) {
        console.log("Good morning");
    }
    else if (hours >= 12 && hours < 18) {
        console.log("Good afternoon");
    }
    else {
        console.log("Good night");
    }

    
    document.getElementById("greetingOutput").textContent = greeting;
    
}

window.onload = function () {
    setGreeting();
}

function setButtonText() {
    document.getElementById("buttonClickText").textContent = "The time right now is " + new Date().toLocaleTimeString();// This line sets the text content of the element with id "buttonClickText" to display the current time in a localized format.
}

function findSum() {
    
    let num1 = document.getElementById("number1").value;// Get the value of the input field with id "number1"
    let num2 = document.getElementById("number2").value;// Get the value of the input field with id "number2"

    
    let sum = parseFloat(num1) + parseFloat(num2);
  
        document.getElementById("sumOutput").textContent = sum; // Display the sum in the element with id "sumOutput"
    
}

function getStringLength() {
    let text = document.getElementById("entry").value; // Get the value of the input field with id "entry"
    let length = text.length; // Get the length of the string

    document.getElementById("stringLengthOutput").textContent = length; // Display the length in the element with id "stringLengthOutput"
}

function togglePassword(){ // This function toggles the visibility of the password input field.
    let passwordInput = document.getElementById("Password");
    if (passwordInput.type === "password") { // If the current type of the input field is "password", change it to "text" to show the password.
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";// If the current type of the input field is "text", change it back to "password" to hide the password.
    }
}

function changeFont() {
    changeText.style.fontFamily = "Arial, sans-serif";// This line changes the font family of the element with id "changeText" to Arial, with a fallback to sans-serif if Arial is not available.
    changeText.style.color = "blue";// This line changes the text color of the element with id "changeText" to blue.
    changeText.style.fontSize = "50px";// This line changes the font size of the element with id "changeText" to 50 pixels.
}

function toggleText() {
    let text = document.getElementById("toggleMessage");
    text.hidden = !text.hidden;// This line toggles the hidden property of the text element. If it's currently hidden, it will be shown, and if it's currently shown, it will be hidden.
}