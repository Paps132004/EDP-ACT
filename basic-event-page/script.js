const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");

const originalHeading = "Welcome to My Event-Driven Webpage";
const originalBackground = "#f5f5f5";

function handleGreetingClick() {
    const name = nameInput.value.trim();

    if (name === "") {
        messageArea.textContent = "Please enter your name first.";
    } else {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = `Welcome, ${name}.`;
    }

    console.log("Greeting button clicked.");
}

function handleBackgroundClick() {
    document.body.style.backgroundColor = "#d6f5d6";
    messageArea.textContent = "Background color changed.";

    console.log("Background button clicked.");
}

function handleResetClick() {
    mainHeading.textContent = originalHeading;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBackground;
    messageArea.textContent = "";

    console.log("Page reset.");
}

function handleInput() {
    messageArea.textContent = `You are typing: ${nameInput.value}`;

    console.log("Input changed.");
}

function handleMouseOver(event) {
    console.log(`The mouse is over the ${event.target.id}.`);
}

greetingButton.addEventListener("click", handleGreetingClick);
backgroundButton.addEventListener("click", handleBackgroundClick);
resetButton.addEventListener("click", handleResetClick);
nameInput.addEventListener("input", handleInput);

greetingButton.addEventListener("mouseover", handleMouseOver);
backgroundButton.addEventListener("mouseover", handleMouseOver);
resetButton.addEventListener("mouseover", handleMouseOver);

console.log("Page loaded successfully.");