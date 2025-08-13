//Final Project of building game 
//Author : Patrus Gurung
//Date: 2025-08-9
//Description: A simple match game where players match pairs of symbols.
// Global Variables
let numSymbols = 0;
let symbols = [];
let flippedCards = [];
let matchesFound = 0;
let guessCount = 0;
let bestScore = localStorage.getItem("bestScore") || null;


// Event Listener
document.getElementById("startButton").addEventListener("click", startGame);
document.getElementById("playAgainButton").addEventListener("click", resetGame);


// Game Functions
//start of the game
function startGame() {
    try {
        //get the number entered by the user 
        let inputVal = parseInt(document.getElementById("numSymbols").value);
        if (isNaN(inputVal) || inputVal < 2) inputVal = 2;
        if (inputVal > 8) inputVal = 8;
        numSymbols = inputVal;

        // Hide start form, show stats
        document.getElementById("startForm").style.display = "none";
        document.getElementById("gameStats").style.display = "block";

        createSymbols();
        createBoard();
        updateStats();
    } catch (error) {
        console.error("Error starting game:", error);
        alert("Something went wrong starting the game!");
    }
}
//Create the list of symbols for the game
function createSymbols() {
    //all the possible symbols such as fruits
    //pick only the number of symbols need for game
    const allPossibleSymbols = ["🍎", "🍌", "🍇", "🍓", "🍒", "🍍", "🥝", "🍉"];
    symbols = allPossibleSymbols.slice(0, numSymbols);
    symbols = [...symbols, ...symbols]; // Duplicate for pairs
    shuffle(symbols); //shuffle the symbols
}
// Shuffle function to randomize the symbols
function shuffle(array) {
    //loop backwards through the array
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
         // Swap the positions of array[i] and array[j]
        [array[i], array[j]] = [array[j], array[i]];
    }
}
// Create the game board with the shuffled cards
function createBoard() {
    const gameBoard = document.getElementById("gameBoard");
    gameBoard.innerHTML = "";
    gameBoard.style.display = "grid";
    gameBoard.style.gridTemplateColumns = `repeat(${symbols.length / 2}, 1fr)`;
// Create each card and add it to the board
    for (let index = 0; index < symbols.length; index++) {
        const card = document.createElement("div");
        card.classList.add("card"); // Add CSS class
        card.dataset.symbol = symbols[index]; // Store the symbol in a custom attribute
        card.dataset.index = index; // Store the index (not used here but can be helpful)
        card.addEventListener("click", handleCardClick); // Click event
        card.textContent = symbols[index]; // Add the symbol (hidden by CSS until flipped)
        gameBoard.appendChild(card); // Add to the board
    }
}

// Handle a card click
function handleCardClick(e) {
    const card = e.target;
    if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
// Flip the card
    card.classList.add("flipped");
    flippedCards.push(card);
  // If two cards are flipped, check if they match
    if (flippedCards.length === 2) {
        guessCount++;
        updateStats();
        checkForMatch();
    }
}
// Check if the two flipped cards match
function checkForMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchesFound++;
        if (matchesFound === numSymbols) {
            endGame();
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
        }, 1000);
    }
    flippedCards = [];
}
// Update the game stats display
function updateStats() {
    document.getElementById("guessCount").textContent = guessCount;
    if (bestScore) {
        document.getElementById("bestScore").style.display = "block";
        document.getElementById("bestScoreValue").textContent = bestScore;
    }
}
//End the game and show results 
function endGame() {
    document.getElementById("finalScore").textContent = guessCount;
    document.getElementById("endGame").style.display = "block";
//if this is the best score, save it
    if (!bestScore || guessCount < bestScore) {
        bestScore = guessCount;
        localStorage.setItem("bestScore", bestScore);
        document.getElementById("newRecord").style.display = "block";
    }
}
//reset the game back to start screen
function resetGame() {
    matchesFound = 0;
    guessCount = 0;
    flippedCards = [];
    document.getElementById("endGame").style.display = "none";
    document.getElementById("startForm").style.display = "block";
    document.getElementById("gameBoard").style.display = "none";
}
