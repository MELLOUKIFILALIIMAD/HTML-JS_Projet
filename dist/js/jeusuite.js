const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Stats du joueur (peut être personnalisé en fonction de la « Force », de l'« Agilité », de l'« Intelligence »)
import { getPlayerStats } from "./stats.js";

/**
 * Récupérer les statistiques du joueur depuis stats.js
 * @typedef {Object} PlayerStats
 * @property {number} hp - Points de vie du joueur
 * @property {number} speed - Vitesse du joueur
 * @property {number} laserCooldown - Temps entre chaque laser
 */
const playerStatsFromLocalStorage = getPlayerStats();
if (isNaN(playerStatsFromLocalStorage.force)) playerStatsFromLocalStorage.force = 0;
if (isNaN(playerStatsFromLocalStorage.agility)) playerStatsFromLocalStorage.agility = 0;
if (isNaN(playerStatsFromLocalStorage.intelligence)) playerStatsFromLocalStorage.intelligence = 0;

/**
 * Stats du joueur (personnalisées par les valeurs des stats)
 * @type {PlayerStats}
 */
let playerStats = {
    hp: 10 + (playerStatsFromLocalStorage.force * 2), // HP basé sur la Force
    speed: 2.5 + (playerStatsFromLocalStorage.agility * 0.25), // Vitesse de base augmentée par Agilité
    laserCooldown: 120 + (playerStatsFromLocalStorage.intelligence * 25) // Cooldown des lasers réduit par Intelligence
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

/**
 * Represents the player in the game.
 * @type {Object}
 * @property {number} x - Cordonées x du joueur.
 * @property {number} y - Cordonées y du joueur.
 * @property {number} width - Largeur du joueur.
 * @property {number} height - Hauteur du joueur.
 * @property {string} color - Couleur du joueur (SSI ne trouve pas image).
 * @property {HTMLImageElement} image - Image du joueur.
 * @property {boolean} moveUp - L'utilisateur ne peut pas aller en haut.
 * @property {boolean} moveDown - L'utilisateur ne peut pas aller en bas.
 * @property {boolean} moveLeft - L'utilisateur ne peut pas aller à gauche.
 * @property {boolean} moveRight - L'utilisateur ne peut pas aller à droite.
 */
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


/**
 * Setup des lasers
 */
class Laser {
    /**
     * Crée une instance laser.
     * @param {number} x 
     * @param {number} y 
     * @param {number} width 
     * @param {number} height 
     * @param {number} speed 
     * @param {string} color 
     * @param {string} direction 
     * @param {number} damage 
     */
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

    /**
     * Déplace le laser dans la direction spécifiée.
     */
    move() {
        switch (this.direction) {
        case "up":
            this.y -= this.speed;
            break;
        case "left":
            this.x -= this.speed;
            break;
        }
    }

    /**
     * Dessine les laser dans le canvas.
     */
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

/**
 * Faire apparaître des lasers à des positions aléatoire au canvas.
 * 
 * @function spawnLaser
 * @returns {void}
 */
function spawnLaser() {
    const directions = ["up", "left"];
    const direction = directions[Math.floor(Math.random() * directions.length)];
    let laser;

    switch (direction) {
    case "up":
        laser = new Laser(Math.random() * canvas.width, canvas.height, 20, 80, 8 + level, level === 1 ? "green" : "red", "up", level === 1 ? 1 : 2); // level === 1 ? verifie si c'est le niveau 1 ça fait 2.5 degats sinon 5 degats (et autre = level 2)
        break;
    case "left":
        laser = new Laser(canvas.width, Math.random() * canvas.height, 80, 20, 8 + level, level === 1 ? "green" : "red", "left", level === 1 ? 1 : 2);
        break;
    }
    // 20 = largeur, 80 = hauteur, 8 = vitesse du laser
    lasers.push(laser);
}

/**
 * Affiche le bouton pour la fin du jeu (chapitre 4)
 * @function findejeu
 * @returns {void}
 */
function findejeu() {
    const fin = document.getElementById("Fin");
    if (fin) {
        fin.style.display = "";
    }
}

document.getElementById("Fin").style.display = "none"; // 

/**
 * Mettre à jour la logique du jeu y compris les mouvements des joueurs et la détection des collisions.
 * @function update
 * @returns {void}
 */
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
        if (laser.x < player.x + player.width && // Si laser x < player.x et sa largeur ... alors hp -= 1 "green" : 2 "red"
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
    if (elapsedTime == 30) {
        gameRunning = false;
        alert("Vous avez gagné");
        alert("Passer à la fin..");
        findejeu();
    }
}

/**
 * Dessine tout les éléments présent dans le Canvas
 * @function draw
 * @returns {void}
 */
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
        const elapsedTime = Math.floor((Date.now() - startTime) / 1000); // le temps commence à 0
        ctx.fillText(`Time: ${elapsedTime}s`, 10, 50); // 10 et 50 sont juste les positions
        ctx.fillText(`Level: ${level}`, 10, 80); // Lvl 1: 0-19s Lvl 2: 20-30secondes
    }

    // Arreter le jeu si hp <= 0
    if (playerStats.hp <= 0) {
        gameRunning = false;
        ctx.fillText("Game Over!", canvas.width / 2 - 50, canvas.height / 2);
        document.getElementById("recommencer").style.display = "";
    };
}

/**
 * Boucle de jeu principale
 * 
 * @function gameLoop
 * @returns {false} - si gameRunning et startTime sont false
 */
function gameLoop() {
    if (!gameRunning || !startTime) return;

    update();
    draw();

    requestAnimationFrame(gameLoop);
}

/**
 * Démarre le chronomètre du jeu et initialise la boucle de jeu.
 * @function startTimer
 * @returns {void}
 */
function startTimer() {
    startTime = Date.now();
    document.getElementById("timerDisplay").innerText = "Le jeu a commencé !";
    console.log("Timer démarré :", startTime); // Verifier si le timer marche
    gameRunning = true;
    gameLoop(); // Commencer la boucle après avoir cliqué
}


// S'assurer que le bouton est bien masqué
document.getElementById("recommencer").style.display = "none";

// Commencer à générer des lasers tout en dépendant du laserCooldown
setInterval(() => {
    if (gameRunning) spawnLaser();
}, playerStats.laserCooldown);