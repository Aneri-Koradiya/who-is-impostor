const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

// Synchronously load the local words list from words.json right at startup
let staticWords = [];
try {
    const rawData = fs.readFileSync(path.join(__dirname, 'words.json'), 'utf8');
    staticWords = JSON.parse(rawData);
    console.log(`📦 Instantly loaded ${staticWords.length} game categories from words.json`);
} catch (err) {
    console.error("⚠️ Error reading words.json. Using emergency hardcoded fallback.", err.message);
    staticWords = [{ category: "Beverages", innocentWord: "Coffee", impostorWord: "Tea" }];
}

// Game State
let players = [];
let gameInProgress = false;
let secretData = { category: '', innocentWord: '', impostorWord: '', impostorIds: [], useHints: true };
let votes = {}; 

/**
 * Instantly grabs a random word pair from our loaded static array memory pool
 */
function getStaticWordPair() {
    const randomIndex = Math.floor(Math.random() * staticWords.length);
    const selectedPair = staticWords[randomIndex];
    console.log("🎲 Static Word Pair Picked:", selectedPair);
    return selectedPair;
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

io.on('connection', (socket) => {
    socket.emit('init', socket.id);

    socket.on('join-game', (name) => {
        if (gameInProgress) return;
        players.push({ id: socket.id, name: name, role: 'Innocent', isDead: false });
        io.emit('update-players', players, gameInProgress, players[0]?.id);
    });

    // Code block is now instantly synchronized without requiring any async network delays
    socket.on('start-game', (config) => {
        const hostId = players[0]?.id;
        if (socket.id !== hostId || players.length < 2 || gameInProgress) return;

        gameInProgress = true;
        votes = {};
        
        const requestedImpostors = config.impostorCount || 1;
        const finalImpostorCount = Math.min(requestedImpostors, Math.max(1, players.length - 1));

        // Get static pair from json array memory instantly
        const pair = getStaticWordPair();
        
        let shuffled = [...players].sort(() => 0.5 - Math.random());
        let assignedImpostors = shuffled.slice(0, finalImpostorCount).map(p => p.id);

        players.forEach((p) => {
            p.isDead = false;
            p.role = assignedImpostors.includes(p.id) ? 'Impostor' : 'Innocent';
        });

        secretData = {
            category: pair.category,
            innocentWord: pair.innocentWord,
            impostorWord: config.useHints ? "No Word" : pair.impostorWord,
            impostorIds: assignedImpostors,
            useHints: config.useHints
        };

        io.emit('game-started', {
            players: players,
            category: secretData.category,
            innocentWord: secretData.innocentWord,
            impostorWord: secretData.impostorWord,
            useHints: secretData.useHints
        });
    });

    socket.on('cast-vote', (targetId) => {
        if (!gameInProgress) return;

        votes[targetId] = (votes[targetId] || 0) + 1;
        
        const totalActivePlayers = players.filter(p => !p.isDead).length;
        const totalVotesCast = Object.values(votes).reduce((a, b) => a + b, 0);

        if (totalVotesCast >= totalActivePlayers) {
            let votedOutId = Object.keys(votes).reduce((a, b) => votes[a] > votes[b] ? a : b);
            let votedPlayer = players.find(p => p.id === votedOutId);
            
            votedPlayer.isDead = true;
            votes = {}; 

            const remaining = players.filter(p => !p.isDead);
            const remainingImpostorsCount = remaining.filter(p => p.role === 'Impostor').length;

            if (votedPlayer.role === 'Impostor') {
                if (remainingImpostorsCount === 0) {
                    endGame("The Innocents win! All Impostors have been captured.");
                } else {
                    io.emit('status-update', `Boom! ${votedPlayer.name} was an Impostor and was eliminated! But another Impostor remains...`);
                    io.emit('update-players', players, gameInProgress, players[0]?.id);
                }
            } else {
                if (remaining.length <= remainingImpostorsCount || (remaining.length <= 2 && remainingImpostorsCount > 0)) {
                    endGame("The Impostors win! They successfully deceived the group.");
                } else {
                    io.emit('status-update', `${votedPlayer.name} was voted out but they were Innocent! The game continues...`);
                    io.emit('update-players', players, gameInProgress, players[0]?.id);
                }
            }
        }
    });

    socket.on('disconnect', () => {
        players = players.filter(p => p.id !== socket.id);
        if (players.length === 0) gameInProgress = false;
        io.emit('update-players', players, gameInProgress, players[0]?.id);
    });
});

function endGame(message) {
    gameInProgress = false;
    const hostId = players[0]?.id;
    const impostors = players.filter(p => p.role === 'Impostor').map(p => p.name).join(', ');

    players.forEach(p => {
        if (p.id === hostId) {
            io.to(p.id).emit('game-over', {
                isHost: true,
                message: message,
                impostorNames: impostors || "None"
            });
        } else {
            io.to(p.id).emit('game-over', {
                isHost: false,
                message: message
            });
        }
        p.isDead = false; 
    });
}

server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Static Game running locally. Access it via http://localhost:${PORT}`);
});