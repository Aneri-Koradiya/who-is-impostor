# 🕵️ Who is the Impostor?

A real-time multiplayer social deduction game built with **Node.js**, **Express.js**, **Socket.IO**, **HTML**, **CSS**, and **JavaScript**.

Players join the same lobby, receive secret roles, discuss clues, and vote to identify the hidden Impostor before it's too late.

---

## 🎮 Game Preview

Who is the Impostor? is a browser-based multiplayer party game where one or more players secretly become the **Impostor** while everyone else are **Innocents**.

The Innocents receive the same secret word, while the Impostor either receives a different word or no word at all (No-Word Mode). Players take turns giving clues, discuss suspicious answers, and vote to eliminate the Impostor.

---

## ✨ Features

- 🎭 Multiplayer lobby
- 👑 Host controls
- 🚀 Start game instantly
- 🎲 Random role assignment
- 📚 Random category & word selection
- 😈 Support for multiple Impostors
- ❓ No-Word Mode
- 🗳️ Real-time voting system
- ☠️ Player elimination
- 🏆 Automatic win detection
- 🔄 Play multiple rounds
- 📱 Responsive Glassmorphism UI

---

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Bootstrap 5

### Backend

- Node.js
- Express.js
- Socket.IO

### Data

- JSON (Static Word Database)

---

## 📂 Project Structure

```
who-is-impostor/
│
├── index.html          # Frontend UI
├── server.js           # Express & Socket.IO Server
├── words.json          # Game Categories & Words
├── package.json
└── README.md
```

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/who-is-impostor.git
```

Go inside the project

```bash
cd who-is-impostor
```

Install dependencies

```bash
npm install
```

Start the server

```bash
node server.js
```

Open your browser

```
http://localhost:3000
```

---

## 🎯 How to Play

1. Open the game in your browser.
2. Enter your nickname.
3. Wait for other players to join.
4. The Host starts the match.
5. Every player secretly receives a role.
6. Innocents receive the same word.
7. The Impostor receives either:
   - A different word, or
   - No word (No-Word Mode).
8. Players discuss clues without revealing the exact word.
9. Everyone votes for the suspected Impostor.
10. The game automatically determines the winner.

---

## 🎲 Game Modes

### Normal Mode

- Innocents receive the same word.
- Impostor receives a similar word.

Example:

Category: Beverages

Innocent → Coffee

Impostor → Tea

---

### No-Word Mode

The Impostor receives no word and must blend into the conversation by listening carefully to the other players.

---

## 📚 Categories Included

Examples include:

- Beverages
- Fast Food
- Footwear
- Bedding Items
- Sports
- Jewelry
- Computers
- Pets
- Public Places
- Fruits
- Kitchen Items
- Clothing
- Stationery
- Board Games

The game randomly selects a category every round.

---

## ⚡ Technologies Used

- Node.js
- Express.js
- Socket.IO
- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6)

---

## 🌟 Future Improvements

- Room Code Support
- Online Matchmaking
- Mobile Optimization
- Player Avatars
- Voice Chat
- In-Game Chat
- Timer per Round
- Leaderboard
- Authentication
- Database Support
- Custom Categories
- Dark/Light Theme

---

## 👩‍💻 Author

**Aneri Koradiya**

MERN Stack Developer

GitHub:
https://github.com/yourusername

LinkedIn:
https://linkedin.com/in/yourprofile

---

## 📄 License

This project is licensed under the MIT License.