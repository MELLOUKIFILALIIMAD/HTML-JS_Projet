const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Stats du joueur (peut être personnalisé en fonction de la « Force », de l'« Agilité », de l'« Intelligence »)
import { getPlayerStats } from "./stats.js";

// Récupérer les statistiques du joueur depuis stats.js
const playerStatsFromLocalStorage = getPlayerStats();
if (isNaN(playerStatsFromLocalStorage.force)) playerStatsFromLocalStorage.force = 0;
if (isNaN(playerStatsFromLocalStorage.agility)) playerStatsFromLocalStorage.agility = 0;
if (isNaN(playerStatsFromLocalStorage.intelligence)) playerStatsFromLocalStorage.intelligence = 0;

// Stats du joueur (personnalisées par les valeurs des stats)
let playerStats = {
    hp: 10 + (playerStatsFromLocalStorage.force * 2), // HP basé sur la Force
    speed: 2.5 + (playerStatsFromLocalStorage.agility * 0.25), // Vitesse de base augmentée par Agilité
    laserCooldown: 120 + (playerStatsFromLocalStorage.intelligence * 15) // Cooldown des lasers réduit par Intelligence
};

// Variables du jeu
let lasers = [];
let level = 1;
let gameRunning;

// Variable pour afficher le temps du jeu...
let startTime;


// Associe la fonction au clic sur le bouton
document.getElementById("startButton").addEventListener("click", startTimer);

const playerImage = new Image();
playerImage.src = "../image/adventurier.png";

// Setup du joueur
const player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    width: 50,
    height: 50,
    color: "white",
    image: playerImage,
    moveUp: false,
    moveDown: false,
    moveLeft: false,
    moveRight: false
};



// Setup des lasers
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


// Controles du jeu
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

// Faire apparaître des lasers
function spawnLaser() {
    const directions = ["up", "down", "left", "right"];
    const direction = directions[Math.floor(Math.random() * directions.length)];
    let laser;

    switch (direction) {
    case "up":
        laser = new Laser(Math.random() * canvas.width, canvas.height, 20, 80, 10 + level, level === 1 ? "green" : "red", "up", level === 1 ? 1 : 2); // level === 1 ? verifie si c'est le niveau 1 ça fait 2.5 degats sinon 5 degats (et autre = level 2)
        break;
    case "down":
        laser = new Laser(Math.random() * canvas.width, -80, 20, 80, 10 + level, level === 1 ? "green" : "red", "down", level === 1 ? 1 : 2);
        break;
    case "left":
        laser = new Laser(canvas.width, Math.random() * canvas.height, 80, 20, 10 + level, level === 1 ? "green" : "red", "left", level === 1 ? 1 : 2);
        break;
    case "right":
        laser = new Laser(-80, Math.random() * canvas.height, 80, 20, 10 + level, level === 1 ? "green" : "red", "right", level === 1 ? 1 : 2);
        break;
    }

    lasers.push(laser);
}

function findejeu() {
    const fin = document.getElementById("Fin");
    if (fin) {
        fin.style.display = "";
    }
}

document.getElementById("Fin").style.display = "none";

// Mettre à jour la logique du jeu
function update() {
    // Mouvement du Joueur
    if (player.moveUp) player.y -= playerStats.speed;
    if (player.moveDown) player.y += playerStats.speed;
    if (player.moveLeft) player.x -= playerStats.speed;
    if (player.moveRight) player.x += playerStats.speed;

    // Maintenir le joueur dans les limites
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

    // Détection de mouvement et de collision par laser
    lasers.forEach((laser, index) => {
        laser.move();

        // Vérifiez si le laser touche le joueur
        if (laser.x < player.x + player.width &&
            laser.x + laser.width > player.x &&
            laser.y < player.y + player.height &&
            laser.y + laser.height > player.y) {
            playerStats.hp -= laser.damage;
            lasers.splice(index, 1); // Retirer le laser après une collision
        }

        // Supprimer les lasers qui se déplacent hors de l'écran
        if (laser.x < -50 || laser.x > canvas.width + 50 || laser.y < -50 || laser.y > canvas.height + 50) {
            lasers.splice(index, 1);
        }
    });

    // Ameliorer le niveau avec le temps
    const elapsedTime = (Date.now() - startTime) / 1000;
    if (elapsedTime > 20) level = 2;
    if (elapsedTime > 30) {
        alert("Vous avez gagné");
        alert("Passer à la fin..");
        findejeu();
        gameRunning = false;
    }
}

// Dessiner tout
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dessiner le joueur
    if (player.image.complete) { // Vérifie si l'image est chargée
        ctx.drawImage(player.image, player.x, player.y, player.width, player.height);
    } else {
        // En cas de problème de chargement, utilisez une couleur de secours
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    // Dessiner les laser
    lasers.forEach((laser) => laser.draw());

    // Dessiner HP
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText(`HP: ${playerStats.hp}`, 10, 20);

    if (startTime) {
        const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
        ctx.fillText(`Time: ${elapsedTime}s`, 10, 50);
        ctx.fillText(`Level: ${level}`, 10, 80);
    }

    // Arreter le jeu si hp <= 0
    if (playerStats.hp <= 0) {
        gameRunning = false;
        ctx.fillText("Game Over!", canvas.width / 2 - 50, canvas.height / 2);
        document.getElementById("recommencer").style.display = "";
    };
}


// Boucle de jeu principale
function gameLoop() {
    if (!gameRunning || !startTime) return;

    update();
    draw();

    requestAnimationFrame(gameLoop);
}


function startTimer() {
    startTime = Date.now();
    document.getElementById("timerDisplay").innerText = "Le jeu a commencé !";
    console.log("Timer démarré :", startTime);
    gameRunning = true;
    gameLoop(); // Commencez la boucle après avoir cliqué
}


// S'assurer que le bouton est bien masqué
document.getElementById("recommencer").style.display = "none";

// Commencer à générer des lasers
setInterval(() => {
    if (gameRunning) spawnLaser();
}, playerStats.laserCooldown);