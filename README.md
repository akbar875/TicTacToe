# Tic Tac Toe + Minimax AI ⭕❌

This project is a classic web-based implementation of Tic Tac Toe. You can play locally against a friend or challenge a smart Bot. The Bot is designed using the Minimax algorithm, making it extremely difficult to beat.

## 🌟 Key Features

* **Two Game Modes:**
    * **Player vs Player:** Play locally with a friend.
    * **Player vs Bot:** Challenge an AI that calculates the best move.
* **Minimax Algorithm:** The Bot evaluates all possible moves to ensure a draw or win (it never loses if played optimally).
* **Turn Selection:** You can swap symbols/turns when playing against the Bot.
* **Visual Indicators:** Winning lines light up when the game ends.
* **Clean Interface:** Responsive and minimalist design with no external library dependencies.

## 🛠️ Technologies Used

* **HTML5:** Semantic application structure.
* **CSS3:** Styling and responsive layout using Flexbox.
* **Vanilla JavaScript (ES6+):** Game logic, DOM manipulation, and AI algorithm implementation.

## 🧠 About the Bot Algorithm

The Bot in this game does not move randomly. It uses the **Minimax** algorithm, a recursive method in game theory.

* The Bot simulates all possible future moves.
* Each outcome is assigned a score (+10 if Bot wins, -10 if Player wins, 0 if draw).
* The Bot always chooses the move with the highest score (maximizing its chances), while assuming you will play perfectly (minimizing the Bot's chances).

## 📂 File Structure

* `index.html`: Main application skeleton.
* `style.css`: Styling and simple animations.
* `tictactoe.js`: Game logic, UI control, and Minimax function.

## 🤝 Contribution

Feel free to **fork** this repository if you want to add new features, fix bugs, or improve the interface design. Pull requests are highly welcome.