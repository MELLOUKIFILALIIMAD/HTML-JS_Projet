export const stats = ["Force", "Intelligence", "Agilité"]; // Tableau de noms de statistiques
export const HP = "Santé";


const MAX_POINTS = 8;   // Points max à attribuer
const MAX_POINTS_PER_STAT = 5; // Points maximum par statistique

function updateStatLimits() {
    let totalPoints = 0;

    // Calculer le total actuel
    stats.forEach(stat => {
        const input = document.getElementById(stat);
        totalPoints += parseInt(input.value || 0, 6);
    });

    const pointsLeft = MAX_POINTS - totalPoints;

    // Ajuster les limites de chaque stat
    stats.forEach(stat => {
        const input = document.getElementById(stat);
        if (input) {
            const currentValue = parseInt(input.value || 0, 6);
            // Limiter la valeur maximale dynamique
            input.max = Math.min(currentValue + Math.max(pointsLeft, 0), MAX_POINTS_PER_STAT);
        }
    });

    // Limiter chaque statistique à un maximum de 5 points
    stats.forEach(stat => {
        const input = document.getElementById(stat);
        if (input) {
            const currentValue = parseInt(input.value || 0, 6);
            if (currentValue > MAX_POINTS_PER_STAT) {
                input.value = MAX_POINTS_PER_STAT; // Réduire à 5 si elle dépasse la limite individuelle
                localStorage.setItem(stat, MAX_POINTS_PER_STAT);  // Attribuer à chaque stat la valeur max possible à attribuer(5)
            }
        }
    });

    // Mettre à jour l'affichage des points restants
    const pointsLeftDisplay = document.getElementById("pointsLeft");
    if (pointsLeftDisplay) {
        pointsLeftDisplay.textContent = Math.max(pointsLeft, 0); // Éviter les valeurs négatives
    }
}



// Exporter la fonction necessaire pour mettre a jour le HP
export function updateHP(forceValue) {
    const newHP = 10 + (forceValue * 2); // HP de base = 10 et 2 HP additionels par point de Force
    const hpInput = document.getElementById(HP);
    const hpDisplay = document.getElementById(`${HP.toLowerCase()}Value`);

    if (hpInput && hpDisplay) {
        hpInput.value = newHP;
        hpDisplay.textContent = newHP; // Afficher newHP comme HP
    }
    localStorage.setItem(HP, newHP); // Mettre a jour la valeur HP
}

// Exporter la fonction pour initialiser les stats
export function initializeStats() {
    const hpInput = document.getElementById(HP);
    const hpDisplay = document.getElementById(`${HP.toLowerCase()}Value`);
    if (localStorage.getItem(HP)) {
        const initialHP = localStorage.getItem(HP);
        hpInput.value = initialHP;  // Implémentation du HP
        hpDisplay.textContent = initialHP; // Affichage du HP
    } else {
        const initialHP = 10;   // SI ne trouve pas de valeur initial hp dans le local storage => donne 10
        localStorage.setItem(HP, 10);   // Ajouter la valeur de HP intial dans le localstorage
        hpInput.value = initialHP;  // Implémentation du HP
        hpDisplay.textContent = initialHP; // Affichage du HP
    }
    
    // N'apporte presque rien au code sauf pour le fait de la fluidité pour l'attribution des stats
    const initialForce = parseInt(document.getElementById("Force")?.value || 0, 6); // Récupère les données entrée dans la statistique "Force"
    updateHP(initialForce); //
    
    stats.forEach(stat => {
        const input = document.getElementById(stat);
        const display = document.getElementById(`${stat.toLowerCase()}Value`);
        
        if (input && display) {
            const storedValue = localStorage.getItem(stat) || 0; // Chaque stat commence par 0 de base si rien n'est dans le localstorage
            input.value = storedValue;  // Prendre la valeur stockée
            display.textContent = storedValue;  // Afficher la valeur stockée
            
            input.addEventListener("input", () => {
                const value = parseInt(input.value || 0, 6);
                display.textContent = value;
                localStorage.setItem(stat, value);
                
                // Si Force change, mettre à jour Santé
                if (stat === "Force") {
                    updateHP(value);
                }

                updateStatLimits();   // Met à jour les limites des stats
            });
        }
    });

    updateStatLimits(); // En cas de changement de page, limite reste la meme
    const forceValue = parseInt(localStorage.getItem("Force") || 0, 6); // Importe la valeur de "Force" du localStorage
    updateHP(forceValue);   // Renvoie la valeur de forceValue à la fonction updateHP
}

// Exporter une fonction pour obtenir les statistiques actuelles du joueur sous forme d'objet
export function getPlayerStats() {
    return {
        hp: parseInt(localStorage.getItem(HP) || 10, 20),   // Valeur max pour HP entre 10 et 2O dependant de "Force"
        force: parseInt(localStorage.getItem("Force") || 0, 6), // Valeur max pour "Force" entre 0 et 5 (si 5 au lieu de 6 = ne fonctionne pas)
        intelligence: parseInt(localStorage.getItem("Intelligence") || 0, 6),   // Valeur max pour "Intelligence" entre 0 et 5
        agility: parseInt(localStorage.getItem("Agilité") || 0, 6)  // Valeur max pou "Agilité" entre 0 et 5
    };
}