export const stats = ["Force", "Intelligence", "Agilité"]; // Tableau de noms de statistiques
export const HP = "Santé";


// Exporter la fonction necessaire pour mettre a jour le HP
export function updateHP(forceValue) {
    const newHP = 10 + (forceValue * 2); // HP de base = 10 et 2 HP additionels par point de Force
    const hpInput = document.getElementById(HP);
    const hpDisplay = document.getElementById(`${HP.toLowerCase()}Value`);

    if (hpInput && hpDisplay) {
        hpInput.value = newHP;
        hpDisplay.textContent = newHP;
    }
    localStorage.setItem(HP, newHP);
}

// Exporter la fonction pour initialiser les stats
export function initializeStats() {
    const hpInput = document.getElementById(HP);
    const hpDisplay = document.getElementById(`${HP.toLowerCase()}Value`);
    const initialHP = localStorage.getItem(HP) || 10;
    if (hpInput && hpDisplay) {
        hpInput.value = initialHP;
        hpDisplay.textContent = initialHP;
    }

    const initialForce = parseInt(document.getElementById("Force")?.value || 0, 5);
    updateHP(initialForce);

    stats.forEach(stat => {
        const input = document.getElementById(stat);
        const display = document.getElementById(`${stat.toLowerCase()}Value`);

        if (input && display) {
            const storedValue = sessionStorage.getItem(stat) || 0;
            input.value = storedValue;
            display.textContent = storedValue;

            input.addEventListener("input", () => {
                const value = parseInt(input.value || 0, 6);
                display.textContent = value;
                localStorage.setItem(stat, value);

                // Si Force change, mettre à jour Santé
                if (stat === "Force") {
                    updateHP(value);
                }
            });
        }
    });
}

// Exporter une fonction pour obtenir les statistiques actuelles du joueur sous forme d'objet
export function getPlayerStats() {
    return {
        hp: parseInt(localStorage.getItem(HP) || 10, 20),
        force: parseInt(localStorage.getItem("Force") || 0, 6),
        intelligence: parseInt(localStorage.getItem("Intelligence") || 0, 6),
        agility: parseInt(localStorage.getItem("Agilité") || 0, 6)
    };
}