document.addEventListener("DOMContentLoaded", () => {

    // Find the button
    const button = document.getElementById("testButton");

    // Find the message
    const message = document.getElementById("message");

    // Listen for button clicks
    button.addEventListener("click", () => {

        message.textContent = "Hello from AHP";

    });

});