// Game constants
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const BLOCK_SIZE = 30;

// Colors for different Tetromino types
const COLORS = {
    0: '#000000', // Empty
    1: '#00FFFF', // I - Cyan
    2: '#FFFF00', // O - Yellow
    3: '#800080', // T - Purple
    4: '#00FF00', // S - Green
    5: '#FF0000', // Z - Red
    6: '#0000FF', // J - Blue
    7: '#FFA500'  // L - Orange
};

// Tetromino shapes and their rotation states
const TETROMINOS = {
    I: {
        color: 1,
        shapes: [
            [
                [0, 0, 0, 0],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 0]
            ],
            [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 1, 1, 1],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0]
            ]
        ]
    },
    O: {
        color: 2,
        shapes: [
            [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ]
        ]
    },
    T: {
        color: 3,
        shapes: [
            [
                [0, 1, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [1, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ]
        ]
    },
    S: {
        color: 4,
        shapes: [
            [
                [0, 1, 1, 0],
                [1, 1, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 0, 0],
                [0, 1, 1, 0],
                [1, 1, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ]
        ]
    },
    Z: {
        color: 5,
        shapes: [
            [
                [1, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 1, 0],
                [0, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 0, 0],
                [1, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [1, 1, 0, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 0]
            ]
        ]
    },
    J: {
        color: 6,
        shapes: [
            [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
                [0, 0, 0, 0]
            ]
        ]
    },
    L: {
        color: 7,
        shapes: [
            [
                [0, 0, 1, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0]
            ],
            [
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 0]
            ],
            [
                [1, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
            ]
        ]
    }
};

// Sound system functions
async function resumeAudioContext() {
    if (audioContext && audioContext.state === 'suspended') {
        try {
            await audioContext.resume();
            console.log('Audio context resumed');
            updateSoundButton();
            return true;
        } catch (e) {
            console.warn('Failed to resume audio context:', e);
            return false;
        }
    }
    return true;
}

function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        // Modern browsers suspend AudioContext by default
        if (audioContext.state === 'suspended') {
            console.log('Audio context suspended, will resume on user interaction');
        }
    } catch (e) {
        console.warn('Web Audio API not supported:', e);
        soundEnabled = false;
    }
    updateSoundButton();
}

function playTone(frequency, duration, type = 'sine', volume = 0.1) {
    if (!soundEnabled || !audioContext || audioContext.state !== 'running') return;

    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(volume * masterVolume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        console.warn('Error playing tone:', e);
    }
}

function playMoveSound() {
    playTone(800, 0.1, 'square', 0.15);
}

function playRotateSound() {
    playTone(600, 0.15, 'sawtooth', 0.2);
}

function playLineClearSound() {
    // Play a chord progression for line clear
    setTimeout(() => playTone(523, 0.2, 'sine', 0.3), 0);   // C
    setTimeout(() => playTone(659, 0.2, 'sine', 0.3), 100); // E
    setTimeout(() => playTone(784, 0.2, 'sine', 0.3), 200); // G
}

function playHardDropSound() {
    playTone(400, 0.3, 'square', 0.25);
}

function playGameOverSound() {
    // Descending notes for game over
    setTimeout(() => playTone(440, 0.3, 'sawtooth', 0.4), 0);   // A
    setTimeout(() => playTone(415, 0.3, 'sawtooth', 0.4), 200); // G#
    setTimeout(() => playTone(392, 0.3, 'sawtooth', 0.4), 400); // G
    setTimeout(() => playTone(370, 0.3, 'sawtooth', 0.4), 600); // F#
    setTimeout(() => playTone(349, 0.3, 'sawtooth', 0.4), 800); // F
}

function playLevelUpSound() {
    // Ascending notes for level up
    setTimeout(() => playTone(523, 0.15, 'sine', 0.3), 0);   // C
    setTimeout(() => playTone(659, 0.15, 'sine', 0.3), 100); // E
    setTimeout(() => playTone(784, 0.15, 'sine', 0.3), 200); // G
    setTimeout(() => playTone(1047, 0.15, 'sine', 0.3), 300); // C (octave higher)
}

async function toggleSound() {
    // If audio is suspended, try to resume it first
    if (audioContext && audioContext.state === 'suspended') {
        const resumed = await resumeAudioContext();
        if (!resumed) return; // Don't toggle if we can't resume
    }

    soundEnabled = !soundEnabled;
    updateSoundButton();
}

function updateSoundButton() {
    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) {
        if (!audioContext || audioContext.state !== 'running') {
            soundBtn.textContent = '🔇';
            soundBtn.title = 'Audio suspended - click to resume';
        } else {
            soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
            soundBtn.title = soundEnabled ? 'Sound on' : 'Sound off';
        }
    }
}

// Make toggleSound globally accessible for HTML onclick
window.toggleSound = toggleSound;

// Game state
let board = [];
let score = 0;
let level = 1;
let lines = 0;
let gameRunning = false;
let gamePaused = false;


// Animation state for line clearing
let animatingLines = [];
let animationTimer = 0;
let animationDuration = 300; // milliseconds
let animationProgress = 0;

// Flying pieces for explosion effect
let flyingPieces = [];

// Current piece state
let currentPiece = null;
let currentPieceX = 0;
let currentPieceY = 0;
let currentPieceRotation = 0;
let nextPiece = null;
let dropTimer = 0;
let dropInterval = 1000; // milliseconds

// Canvas elements
let canvas, ctx;
let nextCanvas, nextCtx;

// Audio elements
let audioContext = null;
let soundEnabled = true;
let masterVolume = 0.5;

// Touch/mouse input variables
let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;
let touchMoved = false;
let lastTapTime = 0;
const DOUBLE_TAP_THRESHOLD = 300; // milliseconds
const SWIPE_THRESHOLD = 50; // pixels
const SWIPE_VELOCITY_THRESHOLD = 0.3; // pixels per millisecond

// Initialize the game
function init() {
    // Get canvas elements
    canvas = document.getElementById('tetris-canvas');
    ctx = canvas.getContext('2d');
    nextCanvas = document.getElementById('next-piece-canvas');
    nextCtx = nextCanvas.getContext('2d');

    // Initialize empty board
    initializeBoard();

    // Initialize audio system
    initAudio();

    // Set up event listeners
    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('pause-btn').addEventListener('click', pauseGame);
    document.addEventListener('keydown', handleKeyPress);

    // Touch event listeners for mobile controls
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false });

    // Set up audio resume on user interaction
    const resumeOnInteraction = async () => {
        await resumeAudioContext();
    };
    document.addEventListener('click', resumeOnInteraction);
    document.addEventListener('keydown', resumeOnInteraction);
    document.addEventListener('touchstart', resumeOnInteraction);

    // Initial render
    render();
}

// Initialize the game board as a 2D array
function initializeBoard() {
    board = [];
    for (let row = 0; row < BOARD_HEIGHT; row++) {
        board[row] = [];
        for (let col = 0; col < BOARD_WIDTH; col++) {
            board[row][col] = 0; // 0 represents empty cell
        }
    }
}

// Render the game board
function render() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw board grid
    for (let row = 0; row < BOARD_HEIGHT; row++) {
        for (let col = 0; col < BOARD_WIDTH; col++) {
            const x = col * BLOCK_SIZE;
            const y = row * BLOCK_SIZE;

            // Check if this row is being animated
            const isAnimating = animatingLines.includes(row);

            // Draw cell background
            if (isAnimating) {
                // Dim the line during animation to show it's being cleared
                ctx.globalAlpha = 0.3;
                ctx.fillStyle = COLORS[board[row][col]];
                ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
                ctx.globalAlpha = 1.0;
            } else {
                ctx.fillStyle = COLORS[board[row][col]];
                ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
            }

            // Draw grid lines
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
        }
    }

    // Draw current piece
    if (currentPiece && gameRunning) {
        const shape = currentPiece.shapes[currentPieceRotation];
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                if (shape[row][col]) {
                    const boardRow = currentPieceY + row;
                    const boardCol = currentPieceX + col;
                    if (boardRow >= 0 && boardRow < BOARD_HEIGHT && boardCol >= 0 && boardCol < BOARD_WIDTH) {
                        const x = boardCol * BLOCK_SIZE;
                        const y = boardRow * BLOCK_SIZE;
                        ctx.fillStyle = COLORS[currentPiece.color];
                        ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
                        ctx.strokeStyle = '#fff';
                        ctx.lineWidth = 2;
                        ctx.strokeRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
                    }
                }
            }
        }
    }

    // Draw next piece
    renderNextPiece();

    // Draw border around the board
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, BOARD_WIDTH * BLOCK_SIZE, BOARD_HEIGHT * BLOCK_SIZE);

    // Draw flying pieces
    for (let piece of flyingPieces) {
        ctx.fillStyle = piece.color;
        ctx.fillRect(piece.x - BLOCK_SIZE / 2, piece.y - BLOCK_SIZE / 2, BLOCK_SIZE, BLOCK_SIZE);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.strokeRect(piece.x - BLOCK_SIZE / 2, piece.y - BLOCK_SIZE / 2, BLOCK_SIZE, BLOCK_SIZE);
    }
}

// Start the game
function startGame() {
    if (!gameRunning) {
        gameRunning = true;
        gamePaused = false;
        document.getElementById('start-btn').textContent = 'Restart';
        document.getElementById('pause-btn').disabled = false;
        initializeBoard();
        score = 0;
        level = 1;
        lines = 0;
        updateUI();
        spawnNewPiece();
        render();
        // Start game loop
        requestAnimationFrame(gameLoop);
    } else {
        // Restart game
        gameRunning = false;
        startGame();
    }
}

// Pause/unpause the game
function pauseGame() {
    if (gameRunning) {
        gamePaused = !gamePaused;
        document.getElementById('pause-btn').textContent = gamePaused ? 'Resume' : 'Pause';
    }
}

// Update UI elements
function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    document.getElementById('lines').textContent = lines;
}

// Get a random Tetromino
function getRandomTetromino() {
    const tetrominoTypes = Object.keys(TETROMINOS);
    const randomType = tetrominoTypes[Math.floor(Math.random() * tetrominoTypes.length)];
    return TETROMINOS[randomType];
}

// Spawn a new piece
function spawnNewPiece() {
    currentPiece = nextPiece || getRandomTetromino();
    nextPiece = getRandomTetromino();

    currentPieceX = Math.floor(BOARD_WIDTH / 2) - 2; // Center horizontally
    currentPieceY = 0;
    currentPieceRotation = Math.floor(Math.random() * currentPiece.shapes.length);

    // Check for game over
    if (isCollision(currentPieceX, currentPieceY, currentPieceRotation)) {
        gameOver();
        return false;
    }

    return true;
}

// Place current piece on the board
function placePieceOnBoard() {
    const shape = currentPiece.shapes[currentPieceRotation];
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            if (shape[row][col]) {
                const boardRow = currentPieceY + row;
                const boardCol = currentPieceX + col;
                if (boardRow >= 0 && boardRow < BOARD_HEIGHT && boardCol >= 0 && boardCol < BOARD_WIDTH) {
                    board[boardRow][boardCol] = currentPiece.color;
                }
            }
        }
    }
}

// Remove current piece from the board (for collision checking)
function removePieceFromBoard() {
    const shape = currentPiece.shapes[currentPieceRotation];
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            if (shape[row][col]) {
                const boardRow = currentPieceY + row;
                const boardCol = currentPieceX + col;
                if (boardRow >= 0 && boardRow < BOARD_HEIGHT && boardCol >= 0 && boardCol < BOARD_WIDTH) {
                    board[boardRow][boardCol] = 0;
                }
            }
        }
    }
}

// Clear completed lines
function clearLines() {
    // Don't clear lines if animation is already running
    if (animatingLines.length > 0) return;

    let completedLines = [];

    // Find all completed lines
    for (let row = BOARD_HEIGHT - 1; row >= 0; row--) {
        if (board[row].every(cell => cell !== 0)) {
            completedLines.push(row);
        }
    }

    if (completedLines.length > 0) {
        // Start animation
        animatingLines = completedLines;
        animationTimer = 0;
        animationProgress = 0;

        // Play line clear sound
        playLineClearSound();

        // Create flying pieces for explosion effect
        for (let row of completedLines) {
            for (let col = 0; col < BOARD_WIDTH; col++) {
                if (board[row][col] !== 0) {
                    const x = col * BLOCK_SIZE + BLOCK_SIZE / 2;
                    const y = row * BLOCK_SIZE + BLOCK_SIZE / 2;
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 5 + 2;
                    flyingPieces.push({
                        x: x,
                        y: y,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed - Math.random() * 3, // Slight upward bias
                        color: COLORS[board[row][col]],
                        lifetime: 2000, // 2 seconds
                        age: 0
                    });
                }
            }
        }
    }
}

// Finish clearing lines after animation
function finishClearLines() {
    let linesCleared = animatingLines.length;

    // Sort in descending order to remove from bottom up
    animatingLines.sort((a, b) => b - a);

    // Remove completed lines
    for (let row of animatingLines) {
        board.splice(row, 1);
    }

    // Add empty rows at the top
    for (let i = 0; i < linesCleared; i++) {
        board.unshift(new Array(BOARD_WIDTH).fill(0));
    }

    // Reset animation state
    animatingLines = [];
    animationTimer = 0;
    animationProgress = 0;

    if (linesCleared > 0) {
        // Update score and lines
        lines += linesCleared;
        score += linesCleared * 100 * level;

        // Level up every 10 lines
        const newLevel = Math.floor(lines / 10) + 1;
        if (newLevel > level) {
            playLevelUpSound();
        }
        level = newLevel;

        // Increase speed with level
        dropInterval = Math.max(50, 1000 - (level - 1) * 50);

        updateUI();
    }
}

// Game over
function gameOver() {
    gameRunning = false;
    document.getElementById('start-btn').textContent = 'Start Game';
    document.getElementById('pause-btn').disabled = true;
    playGameOverSound();
    alert('Game Over! Final Score: ' + score);
}

// Render next piece preview
function renderNextPiece() {
    if (!nextPiece) return;

    // Clear next piece canvas
    nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);

    const shape = nextPiece.shapes[0]; // Use first rotation for preview
    const blockSize = 20; // Smaller blocks for preview

    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            if (shape[row][col]) {
                const x = col * blockSize + 10; // Center in canvas
                const y = row * blockSize + 10;
                nextCtx.fillStyle = COLORS[nextPiece.color];
                nextCtx.fillRect(x, y, blockSize, blockSize);
                nextCtx.strokeStyle = '#fff';
                nextCtx.lineWidth = 1;
                nextCtx.strokeRect(x, y, blockSize, blockSize);
            }
        }
    }
}

// Move piece down
function movePieceDown() {
    if (!currentPiece) return;

    currentPieceY++;
    if (isCollision(currentPieceX, currentPieceY, currentPieceRotation)) {
        currentPieceY--; // Move back up
        placePieceOnBoard();
        clearLines();
        if (!spawnNewPiece()) {
            return; // Game over
        }
    }
}

// Check for collision
function isCollision(x, y, rotation) {
    if (!currentPiece) return false;

    const shape = currentPiece.shapes[rotation];
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            if (shape[row][col]) {
                const boardRow = y + row;
                const boardCol = x + col;

                // Check boundaries
                if (boardCol < 0 || boardCol >= BOARD_WIDTH || boardRow >= BOARD_HEIGHT) {
                    return true;
                }

                // Check collision with existing pieces (but not with current piece)
                if (boardRow >= 0 && board[boardRow][boardCol] !== 0) {
                    return true;
                }
            }
        }
    }
    return false;
}

// Main game loop
function gameLoop(timestamp) {
    if (!gameRunning || gamePaused) {
        requestAnimationFrame(gameLoop);
        return;
    }

    const deltaTime = timestamp - (gameLoop.lastTime || timestamp);

    // Handle piece falling
    dropTimer += deltaTime;
    if (dropTimer > dropInterval) {
        dropTimer = 0;
        movePieceDown();
    }

    // Handle line clearing animation
    if (animatingLines.length > 0) {
        animationTimer += deltaTime;
        animationProgress = Math.min(animationTimer / animationDuration, 1.0);

        // Finish animation when complete
        if (animationProgress >= 1.0) {
            finishClearLines();
        }
    }

    // Update flying pieces
    for (let i = flyingPieces.length - 1; i >= 0; i--) {
        const piece = flyingPieces[i];
        piece.age += deltaTime;
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.vy += 0.1; // Gravity

        // Remove pieces that are off screen or expired
        if (piece.age > piece.lifetime ||
            piece.x < -BLOCK_SIZE || piece.x > BOARD_WIDTH * BLOCK_SIZE + BLOCK_SIZE ||
            piece.y > BOARD_HEIGHT * BLOCK_SIZE + BLOCK_SIZE) {
            flyingPieces.splice(i, 1);
        }
    }

    gameLoop.lastTime = timestamp;
    render();
    requestAnimationFrame(gameLoop);
}

// Handle keyboard input
function handleKeyPress(event) {
    if (!gameRunning || gamePaused || !currentPiece) return;

    switch (event.keyCode) {
        case 37: // Left arrow
            event.preventDefault();
            movePiece(-1, 0);
            break;
        case 39: // Right arrow
            event.preventDefault();
            movePiece(1, 0);
            break;
        case 40: // Down arrow
            event.preventDefault();
            movePieceDown();
            break;
        case 38: // Up arrow
            event.preventDefault();
            rotatePiece();
            break;
        case 32: // Space bar
            event.preventDefault();
            hardDrop();
            break;
    }
}

// Handle touch start
function handleTouchStart(event) {
    event.preventDefault();
    if (!gameRunning || gamePaused || !currentPiece) return;

    const touch = event.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    touchStartTime = Date.now();
    touchMoved = false;
}

// Handle touch move
function handleTouchMove(event) {
    event.preventDefault();
    if (!gameRunning || gamePaused || !currentPiece) return;

    touchMoved = true;
}

// Handle touch end
function handleTouchEnd(event) {
    event.preventDefault();
    if (!gameRunning || gamePaused || !currentPiece) return;

    const touch = event.changedTouches[0];
    const touchEndX = touch.clientX;
    const touchEndY = touch.clientY;
    const touchEndTime = Date.now();

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    const deltaTime = touchEndTime - touchStartTime;

    // Check for swipe gestures
    if (touchMoved && deltaTime < 500) { // Swipe must be quick
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);

        if (absDeltaX > SWIPE_THRESHOLD && absDeltaX > absDeltaY) {
            // Horizontal swipe
            if (deltaX > 0) {
                // Swipe right - move piece right
                movePiece(1, 0);
            } else {
                // Swipe left - move piece left
                movePiece(-1, 0);
            }
        } else if (absDeltaY > SWIPE_THRESHOLD && absDeltaY > absDeltaX) {
            // Vertical swipe
            if (deltaY > 0) {
                // Swipe down - hard drop
                hardDrop();
            }
        }
    } else if (!touchMoved) {
        // Tap gesture - rotate piece
        rotatePiece();
    }
}

// Move piece horizontally
function movePiece(dx, dy) {
    const newX = currentPieceX + dx;
    const newY = currentPieceY + dy;

    if (!isCollision(newX, newY, currentPieceRotation)) {
        currentPieceX = newX;
        currentPieceY = newY;
        playMoveSound();
    }
}

// Rotate piece
function rotatePiece() {
    const newRotation = (currentPieceRotation + 1) % currentPiece.shapes.length;

    if (!isCollision(currentPieceX, currentPieceY, newRotation)) {
        currentPieceRotation = newRotation;
        playRotateSound();
    }
}

// Hard drop piece
function hardDrop() {
    while (!isCollision(currentPieceX, currentPieceY + 1, currentPieceRotation)) {
        currentPieceY++;
        score += 2; // Bonus points for hard drop
    }
    playHardDropSound();
    movePieceDown(); // Place the piece
    updateUI();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);