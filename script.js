
// HTML-la irukkura buttons-ah JavaScript-ku connect panrom
const rockButton = document.getElementById("rock");
const paperButton = document.getElementById("paper");
const scissorsButton = document.getElementById("scissors");

// Result message and emoji boxes-ah connect panrom
const resultEl = document.getElementById("result");
const playerDisplay = document.getElementById("player-choice");
const computerDisplay = document.getElementById("computer-choice");

// Computer choose panna mudiyura 3 options
const choices = ["rock", "paper", "scissors"];

// Ovvoru choice-kum corresponding emoji assign panrom
const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};


// COMPUTER CHOICE FUNCTION

function getComputerChoice() {

    // Math.random() random number generate pannum
    // Math.floor() andha number-ah whole number-ah round down pannum
    const randomIndex = Math.floor(Math.random() * choices.length);

    // Random-ah select aana choice-ah return pannum
    return choices[randomIndex];
}


// WINNER DECIDE PANRA FUNCTION

function getWinner(user, computer) {

    // Rendu perum same choice choose pannina tie
    if (user === computer) return "tie";

    // Indha conditions-la user win pannuvanga
    if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) {
        return "user";
    }

    // Mela irukkura conditions edhuvum true illana
    // computer win pannirukkum
    return "computer";
}


// GAME PLAY PANRA MAIN FUNCTION

function playRound(userChoice) {

    // Computer-oda random choice-ah get panrom
    const computerChoice = getComputerChoice();

    // Yaar win pannanga nu check panrom
    const winner = getWinner(userChoice, computerChoice);


    // Player and computer-oda emoji display panrom
    playerDisplay.textContent = emojis[userChoice];
    computerDisplay.textContent = emojis[computerChoice];


    // Previous animation-ah remove panrom
    playerDisplay.style.animation = "none";
    computerDisplay.style.animation = "none";

    // Animation-ah restart panna use panrom
    playerDisplay.offsetWidth;


    // USER WIN PANNA
    if (winner === "user") {

        // Win message display aagum
        resultEl.textContent = "🎉 YOU WIN!";

        // Player emoji bounce animation play aagum
        playerDisplay.style.animation = "winBounce 0.6s";

        // Confetti effect varum
        showConfetti();
    }

    // COMPUTER WIN PANNA
    else if (winner === "computer") {

        // Lose message display aagum
        resultEl.textContent = "😮 COMPUTER WINS!";

        // Computer emoji shake animation play aagum
        computerDisplay.style.animation = "loseShake 0.6s";
    }

    // RENDU PERUM SAME CHOICE CHOOSE PANNA
    else {

        // Tie message display aagum
        resultEl.textContent = "🤝 IT'S A TIE!";

        // Rendu emoji-kum pulse animation varum
        playerDisplay.style.animation = "tiePulse 0.6s";
        computerDisplay.style.animation = "tiePulse 0.6s";
    }
}


// CONFETTI EFFECT FUNCTION

function showConfetti() {

    // HTML-la irukkura confetti container-ah select panrom
    const confettiBox = document.getElementById("confetti");

    // Confetti-ku use panna emojis
    const pieces = ["🎉", "✨", "🎊", "💙","🎉", "✨", "🎊", "💙","🎉", "✨", "🎊", "💙","🎉", "✨", "🎊", "💙","🎉", "✨", "🎊", "💙"];

    // 25 confetti pieces create panna loop use panrom
    for (let i = 0; i < 25; i++) {

        // Pudhu span element create panrom
        const piece = document.createElement("span");

        // Span-ku confetti-piece class add panrom
        piece.classList.add("confetti-piece");

        // Random confetti emoji select panrom
        piece.textContent = pieces[
            Math.floor(Math.random() * pieces.length)
        ];

        // Screen-la random horizontal position set panrom
        piece.style.left = Math.random() * 100 + "vw";

        // Confetti-ah HTML container-kulla add panrom
        confettiBox.appendChild(piece);

        // 2 seconds apram confetti element-ah remove panrom
        setTimeout(() => {
            piece.remove();
        }, 2000);
    }
}


// BUTTON CLICK EVENTS

// Rock button click pannina playRound function call aagum
rockButton.addEventListener("click", () => playRound("rock"));

// Paper button click pannina playRound function call aagum
paperButton.addEventListener("click", () => playRound("paper"));

// Scissors button click pannina playRound function call aagum
scissorsButton.addEventListener("click", () => playRound("scissors"));
