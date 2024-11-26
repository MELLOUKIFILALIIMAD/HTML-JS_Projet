const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Player stats (can be customized based on "Force", "Agility", "Intelligence")
import { getPlayerStats } from "./stats.js";

// Récupérer les statistiques du joueur depuis stats.js
const playerStatsFromLocalStorage = getPlayerStats();
if (isNaN(playerStatsFromLocalStorage.force)) playerStatsFromLocalStorage.force = 0;
if (isNaN(playerStatsFromLocalStorage.agility)) playerStatsFromLocalStorage.agility = 0;
if (isNaN(playerStatsFromLocalStorage.intelligence)) playerStatsFromLocalStorage.intelligence = 0;

// Player stats (personnalisées par les valeurs des stats)
let playerStats = {
    hp: 10 + (playerStatsFromLocalStorage.force * 2), // HP basé sur la Force
    speed: 4 + (playerStatsFromLocalStorage.agility * 0.5), // Vitesse de base augmentée par Agilité
    laserCooldown: 1000 + (playerStatsFromLocalStorage.intelligence * 250) // Cooldown des lasers réduit par Intelligence
};

// Game variables
let lasers = [];
let startTime = Date.now();
let level = 1;
let gameRunning = true;

// Player setup
const player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    width: 20,
    height: 20,
    color: "white",
    moveUp: false,
    moveDown: false,
    moveLeft: false,
    moveRight: false
};

// Laser setup
class Laser {
    constructor(x, y, width, height, speed, color, direction, damage) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;
        this.direction = direction;
        this.damage = damage;
    }

    move() {
        switch (this.direction) {
        case "up":
            this.y -= this.speed;
            break;
        case "down":
            this.y += this.speed;
            break;
        case "left":
            this.x -= this.speed;
            break;
        case "right":
            this.x += this.speed;
            break;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

// Game controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") player.moveUp = true;
    if (e.key === "ArrowDown") player.moveDown = true;
    if (e.key === "ArrowLeft") player.moveLeft = true;
    if (e.key === "ArrowRight") player.moveRight = true;
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowUp") player.moveUp = false;
    if (e.key === "ArrowDown") player.moveDown = false;
    if (e.key === "ArrowLeft") player.moveLeft = false;
    if (e.key === "ArrowRight") player.moveRight = false;
});

// Spawn lasers
function spawnLaser() {
    const directions = ["up", "down", "left", "right"];
    const direction = directions[Math.floor(Math.random() * directions.length)];
    let laser;

    switch (direction) {
    case "up":
        laser = new Laser(Math.random() * canvas.width, canvas.height, 10, 40, 4 + level, level === 1 ? "green" : "red", "up", level === 1 ? 3 : 5);
        break;
    case "down":
        laser = new Laser(Math.random() * canvas.width, -40, 10, 40, 4 + level, level === 1 ? "green" : "red", "down", level === 1 ? 3 : 5);
        break;
    case "left":
        laser = new Laser(canvas.width, Math.random() * canvas.height, 40, 10, 4 + level, level === 1 ? "green" : "red", "left", level === 1 ? 3 : 5);
        break;
    case "right":
        laser = new Laser(-40, Math.random() * canvas.height, 40, 10, 4 + level, level === 1 ? "green" : "red", "right", level === 1 ? 3 : 5);
        break;
    }

    lasers.push(laser);
}

// Update game logic
function update() {
    // Player movement
    if (player.moveUp) player.y -= playerStats.speed;
    if (player.moveDown) player.y += playerStats.speed;
    if (player.moveLeft) player.x -= playerStats.speed;
    if (player.moveRight) player.x += playerStats.speed;

    // Keep player within bounds
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

    // Laser movement and collision detection
    lasers.forEach((laser, index) => {
        laser.move();

        // Check if laser hits player
        if (laser.x < player.x + player.width &&
            laser.x + laser.width > player.x &&
            laser.y < player.y + player.height &&
            laser.y + laser.height > player.y) {
            playerStats.hp -= laser.damage;
            lasers.splice(index, 1); // Remove laser after collision
        }

        // Remove lasers that move off-screen
        if (laser.x < -50 || laser.x > canvas.width + 50 || laser.y < -50 || laser.y > canvas.height + 50) {
            lasers.splice(index, 1);
        }
    });

    // Update level based on time
    const elapsedTime = (Date.now() - startTime) / 1000;
    if (elapsedTime > 40) level = 2;
    if (elapsedTime > 60) gameRunning = false;
}

// Draw everything
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw lasers
    lasers.forEach((laser) => laser.draw());

    // Draw HP
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText(`HP: ${playerStats.hp}`, 10, 20);

    // End game if HP <= 0
    if (playerStats.hp <= 0) {
        gameRunning = false;
        ctx.fillText("Game Over!", canvas.width / 2 - 50, canvas.height / 2);
        document.getElementById("recommencer").style.display = "block";
        recommencerButton.addEventListener("click", () => {
            recommencerButton.style.display = "none"; // Hide the button once clicked
            gameLoop();
        });
    }
}

// Main game loop
function gameLoop() {
    if (!gameRunning) return;
    
    update();
    draw();
    
    requestAnimationFrame(gameLoop);
}


// Start spawning lasers
setInterval(() => {
    if (gameRunning) spawnLaser();
}, playerStats.laserCooldown);

// Start game
gameLoop();
