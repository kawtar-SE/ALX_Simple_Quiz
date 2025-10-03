// Function to check the user's answer
function checkAnswer() {
    // Step 1: correct answer
    let correctAnswer = "4";

    // Step 2: get the selected radio button
    let selectedOption = document.querySelector('input[name="quiz"]:checked');

    // Step 3: check if user selected something
    if (!selectedOption) {
        document.getElementById("feedback").textContent = "Please select an answer!";
        return;
    }

    let userAnswer = selectedOption.value;

    // Step 4: compare with correct answer
    if (userAnswer === correctAnswer) {
        document.getElementById("feedback").textContent = "Correct! Well done.";
    } else {
        document.getElementById("feedback").textContent = "That's incorrect. Try again!";
    }
}

// Step 5: add event listener
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
