document.addEventListener("DOMContentLoaded", () => {
    /* ========== Hamburger Menu ========== */
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const MOBILE_WIDTH = 768;

    function handleResize() {
        if (window.innerWidth <= MOBILE_WIDTH) {
            navLinks.classList.add("mobile");
            hamburger.style.display = "block";
        } else {
            navLinks.classList.remove("mobile", "show");
            hamburger.style.display = "none";
        }
    }

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("show");
        hamburger.classList.toggle("rotate"); // optional rotation
    });

    handleResize();
    window.addEventListener("resize", handleResize);

    /* ========== Tic Tac Toe Game ========== */
    const cells = document.querySelectorAll(".cell");
    const statusText = document.getElementById("game-status");
    const restartBtn = document.getElementById("restart-btn");

    if (cells.length > 0) {
        let currentPlayer = "X";
        let board = Array(9).fill("");
        let gameActive = true;

        const wins = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];

        function clickCell(e) {
            const i = e.target.dataset.index;
            if (board[i] || !gameActive) return;
            board[i] = currentPlayer;
            e.target.textContent = currentPlayer;
            checkGame();
        }

        function checkGame() {
            for (let w of wins) {
                const [a,b,c] = w;
                if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                    statusText.textContent = `🎉 Player ${currentPlayer} wins!`;
                    gameActive = false;
                    return;
                }
            }

            if (!board.includes("")) {
                statusText.textContent = "🤝 It's a draw!";
                gameActive = false;
                return;
            }

            currentPlayer = currentPlayer === "X" ? "O" : "X";
            statusText.textContent = `Player ${currentPlayer}'s turn`;
        }

        restartBtn.addEventListener("click", () => {
            board.fill("");
            gameActive = true;
            currentPlayer = "X";
            statusText.textContent = "Player X's turn";
            cells.forEach(c => c.textContent = "");
        });

        cells.forEach(cell => cell.addEventListener("click", clickCell));
    }
});
