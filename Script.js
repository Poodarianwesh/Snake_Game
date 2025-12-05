window.addEventListener("load", () => {
    // Game variables
    let inputDir = { x: 0, y: 0 }; // no movement until key pressed
    let speed = 9;
    let score = 0;
    let lastPaintTime = 0;

    let snakeArr = [{ x: 13, y: 15 }]; // starting position
    let food = { x: 6, y: 7 };

    const board = document.getElementById("board");
    const scoreBox = document.getElementById("scoreBox");
    const hiscoreBox = document.getElementById("hiscoreBox");

    let hiscoreVal = 0;
    alert("Press any arrow key to start the game!");
    // ===== Main loop =====
    function main(ctime) {
        window.requestAnimationFrame(main);
        if ((ctime - lastPaintTime) / 1000 < 1 / speed) return;
        lastPaintTime = ctime;
        gameEngine();
    }

    // ===== Collision check =====
    function isCollide(snake) {
        // Self collision
        for (let i = 1; i < snake.length; i++) {
            if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
                return true;
            }
        }

        // Wall collision (valid 1..18)
        if (
            snake[0].x < 1 || snake[0].x > 18 ||
            snake[0].y < 1 || snake[0].y > 18
        ) {
            return true;
        }
        return false;
    }

    // ===== Game engine =====
    function gameEngine() {
        // 1. Game over
        if (isCollide(snakeArr)) {
            alert("Game Over. Press OK and use arrow keys to play again!");
            inputDir = { x: 0, y: 0 };
            snakeArr = [{ x: 13, y: 15 }];
            score = 0;
            scoreBox.innerHTML = "Score: " + score;
            return; // don't draw old frame
        }

        // 2. When snake eats food
        if (snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
            score++;
            if (score > hiscoreVal) {
                hiscoreVal = score;
                localStorage.setItem("hiscore", JSON.stringify(hiscoreVal));
                hiscoreBox.innerHTML = "HiScore: " + hiscoreVal;
            }
            scoreBox.innerHTML = "Score: " + score;

            // add new head
            snakeArr.unshift({
                x: snakeArr[0].x + inputDir.x,
                y: snakeArr[0].y + inputDir.y
            });

            let a = 2, b = 16;
            food = {
                x: Math.round(a + (b - a) * Math.random()),
                y: Math.round(a + (b - a) * Math.random())
            };
        }

        // 3. Move the snake
        for (let i = snakeArr.length - 2; i >= 0; i--) {
            snakeArr[i + 1] = { ...snakeArr[i] };
        }
        snakeArr[0].x += inputDir.x;
        snakeArr[0].y += inputDir.y;

        // 4. Draw snake and food
        board.innerHTML = "";

        // draw snake
        snakeArr.forEach((seg, index) => {
            const el = document.createElement("div");
            el.style.gridRowStart = seg.y;
            el.style.gridColumnStart = seg.x;
            el.classList.add(index === 0 ? "head" : "snake");
            board.appendChild(el);
        });

        // draw food
        const foodEl = document.createElement("div");
        foodEl.style.gridRowStart = food.y;
        foodEl.style.gridColumnStart = food.x;
        foodEl.classList.add("food");
        board.appendChild(foodEl);
    }

    // ===== High score init =====
    const stored = localStorage.getItem("hiscore");
    if (stored === null) {
        hiscoreVal = 0;
        localStorage.setItem("hiscore", JSON.stringify(hiscoreVal));
    } else {
        hiscoreVal = JSON.parse(stored);
        hiscoreBox.innerHTML = "HighScore: " + hiscoreVal;
    }

    // ===== Start game loop =====
    window.requestAnimationFrame(main);

    // ===== Controls =====
    window.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowUp":
                inputDir = { x: 0, y: -1 };
                break;
            case "ArrowDown":
                inputDir = { x: 0, y: 1 };
                break;
            case "ArrowLeft":
                inputDir = { x: -1, y: 0 };
                break;
            case "ArrowRight":
                inputDir = { x: 1, y: 0 };
                break;
        }
    });
});
