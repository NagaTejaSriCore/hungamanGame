const words = ["python", "computer", "database", "programming", "student"];
let word = words[Math.floor(Math.random() * words.length)];

let guessedLetters = [];
let tries = 6;

function updateGame() {
    let displayWord = "";

    for (let letter of word) {
        if (guessedLetters.includes(letter)) {
            displayWord += letter + " ";
        } else {
            displayWord += "_ ";
        }
    }

    document.getElementById("word").textContent = "Word: " + displayWord;
    document.getElementById("tries").textContent = tries;
    document.getElementById("guessed").textContent = guessedLetters.join(", ");

    if (!displayWord.includes("_")) {
        document.getElementById("message").textContent =
            "Congratulations! You guessed the word!";
    }

    if (tries === 0) {
        document.getElementById("message").textContent =
            "Game Over! The word was " + word;
        document.getElementById("message").style.color="red";
    }
}

function guessLetter() {
    const input = document.getElementById("inputLetter");
    const guess = input.value.toLowerCase();
    input.value = "";

    if (guess.length !== 1 || !/[a-z]/.test(guess)) {
        document.getElementById("message").textContent =
            "Please enter a single alphabet letter.";
        document.getElementById("message").style.color="red";
        return;
    }

    if (guessedLetters.includes(guess)) {
        document.getElementById("message").textContent =
            "You already guessed that letter.";
        document.getElementById("message").style.color="red";
        return;
    }

    guessedLetters.push(guess);

    if (!word.includes(guess)) {
        tries--;
        document.getElementById("message").textContent = "Wrong guess!";
        document.getElementById("message").style.color="red";
        
    } else {
        document.getElementById("message").textContent = "Correct guess!";
        document.getElementById("message").style.color="green";
    }

    updateGame();
}

updateGame();
