
// Love Sliding Puzzle 💗

// Game settings
const SIZE = 3;
const EMPTY = 0;

// Default girlfriend photo
const PUZZLE_IMAGE = "assets/pz-selene-1.jpeg";

// Game state
let tiles = [];
let moves = 0;
let seconds = 0;
let timerInterval = null;
let gameStarted = false;

// HTML elements
const board = document.getElementById("puzzle-board");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const shuffleButton = document.getElementById("shuffle-btn");
const previewButton = document.getElementById("preview-btn");

// Create solved puzzle
function createSolvedPuzzle() {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, EMPTY];
}


// Render puzzle tiles using girlfriend's photo
function renderBoard() {
    board.innerHTML = "";

    tiles.forEach((tile, index) => {
        const button = document.createElement("button");

        button.classList.add("puzzle-tile");

        if (tile === EMPTY) {
            button.classList.add("empty");
            button.textContent = "";
        } else {
            // Hide numbers
            button.textContent = "";

            // Set photo as tile background
            button.style.backgroundImage =
                `url("${PUZZLE_IMAGE}")`;

            button.style.backgroundSize = "300% 300%";
            button.style.backgroundRepeat = "no-repeat";

            // Calculate original image position
            const originalIndex = tile - 1;

            const row = Math.floor(originalIndex / SIZE);
            const col = originalIndex % SIZE;

            button.style.backgroundPosition =
                `${col * 50}% ${row * 50}%`;

            button.setAttribute(
                "aria-label",
                `Puzzle piece ${tile}`
            );

            button.addEventListener("click", () => {
                moveTile(index);
            });
        }

        board.appendChild(button);
    });
}

// Find empty tile
function findEmptyTile() {
    return tiles.indexOf(EMPTY);
}

// Check whether two tiles are next to each other
function isAdjacent(index1, index2) {
    const row1 = Math.floor(index1 / SIZE);
    const col1 = index1 % SIZE;

    const row2 = Math.floor(index2 / SIZE);
    const col2 = index2 % SIZE;

    const rowDistance = Math.abs(row1 - row2);
    const colDistance = Math.abs(col1 - col2);

    return rowDistance + colDistance === 1;
}

// Move a tile
function moveTile(index) {
    const emptyIndex = findEmptyTile();

    if (!isAdjacent(index, emptyIndex)) {
        return;
    }

    // Start timer on first move
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }

    // Swap tiles
    [tiles[index], tiles[emptyIndex]] =
        [tiles[emptyIndex], tiles[index]];

    moves++;

    updateMoves();
    renderBoard();

    // Check if puzzle is solved
    if (checkWin()) {
        stopTimer();

        setTimeout(() => {
            alert(
                "Omedettoooo!!!!\n\n" +
                "Ternyata putrinya Om Yon pinter ehek ❤️\n" +
                "Keren bangettttt honey bisa kelarin dalam " + moves +
                " gerakan dan " + formatTime(seconds) + "!!!!!🔥"
            );
        }, 200);
    }
}

// Shuffle puzzle using valid moves
function shufflePuzzle() {
    createSolvedPuzzle();

    let previousEmptyIndex = -1;

    // Perform 150 random legal moves
    for (let i = 0; i < 150; i++) {
        const emptyIndex = findEmptyTile();

        const possibleMoves = [];

        for (let j = 0; j < tiles.length; j++) {
            if (
                isAdjacent(j, emptyIndex) &&
                j !== previousEmptyIndex
            ) {
                possibleMoves.push(j);
            }
        }

        const randomIndex = Math.floor(
            Math.random() * possibleMoves.length
        );

        const selectedIndex = possibleMoves[randomIndex];

        [tiles[selectedIndex], tiles[emptyIndex]] =
            [tiles[emptyIndex], tiles[selectedIndex]];

        previousEmptyIndex = emptyIndex;
    }

    // Reset game information
    moves = 0;
    seconds = 0;
    gameStarted = false;

    stopTimer();
    updateMoves();
    updateTimer();
    renderBoard();
}

// Update move counter
function updateMoves() {
    movesDisplay.textContent = moves;
}

// Format time as MM:SS
function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );
}

// Update timer display
function updateTimer() {
    timerDisplay.textContent = formatTime(seconds);
}

// Start timer
function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {
        seconds++;
        updateTimer();
    }, 1000);
}

// Stop timer
function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Check whether puzzle is solved
function checkWin() {
    for (let i = 0; i < 8; i++) {
        if (tiles[i] !== i + 1) {
            return false;
        }
    }

    return tiles[8] === EMPTY;
}

// Preview button
previewButton.addEventListener("click", () => {
    alert("IHHHHHHH GABOLEH CAPEK, LAMALOH AKU BIKINNYA 😭");
});

// Shuffle button
shuffleButton.addEventListener("click", shufflePuzzle);

// Start game
createSolvedPuzzle();
shufflePuzzle();
