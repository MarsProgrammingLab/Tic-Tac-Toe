// Game Board IIFE Module
const gameBoard = (() => {
    // Game board array
    const board = ['', '', '','', '', '','', '', ''];

    // Factory function to retrieve value of cell
    const getCell = (i) => board[i];

    // Factory function to set cell that's selected
    const setCell = (i, val) => {
        if(board[i] === '') {
            board[i] = val;
        } else {
            return;
        }
    }

    // Factory function to reset board
    const restart = () => {
        for(let i = 0; i < board.length; i++) {
            board[i] = '';
        }
    }
    // Module returns object containing declared functions
    // Creates a public interface while keeping internal variables 
    // and functions hidden or private (encapsulation)
    return {
        getCell,
        setCell,
        restart
    };
})();

// Display controller Module IIFE
const displayController = (() => {
    // DOM Elements for game
    const cells = document.getElementsByClassName('cell');
    const gameState = document.getElementById('game-state');
    const restartBtn = document.getElementById('restart-button');
    
    // Updates every cell's text to match the board array
    const renderBoard = () => {
        Array.from(cells).forEach((cell, index) => {
            cell.textContent = gameBoard.getCell(index);
        });
    };
    
    // Updates the status message ("X's turn", "Player X Won!", etc.)
    const updateStatus = (message) => {
        gameState.textContent = message;
        gameState.classList.add('status-message');
    };

    // Wires up restart button — calls game.restart() on click
    restartBtn.addEventListener('click', () => game.restart());

    return { renderBoard, updateStatus, cells };

})();


// Game Module IIFE
const game = (() => {
    let isGameOver = false;

    const playerX = 'X';
    const playerO = 'O';
    let currentPlayer = playerX;

    // Constants for game status
    const PLAYERX_WON = 'Player X Won!';
    const PLAYERO_WON = 'Player O Won!';
    const TIE = 'TIE';

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    const swapPlayer = () => {
        // Assign currentPlayer to X if currentPlayer is O, else O
        currentPlayer = (currentPlayer == playerO) ? playerX : playerO;
    }

    // Checks all winning conditions against the current board state
    const checkWinner = () => {
        for (let[a, b, c] of winningConditions) {
            const cellA = gameBoard.getCell(a);
            if (cellA !== '' && cellA === gameBoard.getCell(b) && cellA === gameBoard.getCell(c)) {
                return cellA === playerX ? PLAYERX_WON : PLAYERO_WON;
            }
        }

        // No winner — check for tie (no empty cells left)
        const isBoardFull = [0,1,2,3,4,5,6,7,8].every(i => gameBoard.getCell(i) !== '');
        return isBoardFull ? TIE : null; // null means game is still ongoing
    };

    // Called when a player clicks a cell
    const handleClick = (index) => {
        if (isGameOver) return;               // ignore clicks after game ends
        if (gameBoard.getCell(index) !== '') return; // ignore occupied cells

        gameBoard.setCell(index, currentPlayer); // write move to board data
        displayController.renderBoard();         // sync DOM to board data

        const result = checkWinner();

        if (result) {
            displayController.updateStatus(result); // show "X Won!" / "TIE"
            isGameOver = true;
        } else {
            swapPlayer();
            displayController.updateStatus(`Player ${currentPlayer}'s turn`);
        }
    };

    // Resets everything back to the initial state
    const restart = () => {
        gameBoard.restart();
        isGameOver = false;
        currentPlayer = playerX;
        displayController.renderBoard();
        displayController.updateStatus(`Player ${currentPlayer}'s turn`);
    };

    // Attach click listeners to each cell using its index
    Array.from(displayController.cells).forEach((cell, i) => {
        cell.addEventListener('click', () => handleClick(i));
    });

    // Show whose turn it is immediately on load
    displayController.updateStatus(`Player ${currentPlayer}'s turn`);

    return { restart };

})();


