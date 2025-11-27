let count = 0;

const counterDisplay = document.getElementById("counter");
const clickButton = document.getElementById("clickButton");
const resetButton = document.getElementById("resetButton");

clickButton.addEventListener("click", function() {
    count = count + 1;
    counterDisplay.textContent = count;
});

resetButton.addEventListener("click", function() {
    count = 0;
    counterDisplay.textContent = count;
});
