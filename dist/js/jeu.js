// Fonction pour afficher la section sélectionnée et cacher le reste
function showContent(sectionId) {
    // Cacher toutes les sections
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(section => (section.style.display = "none"));

    // Vérifier si la section demandée existe
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        // Afficher la section demandée
        selectedSection.style.display = "block";

        // Sauvegarder la section actuelle dans sessionStorage
        sessionStorage.setItem("currentSection", sectionId);
    } else {
        console.error(`La section avec l'ID "${sectionId}" n'existe pas sur cette page.`);
    }
}


// Ajouter la fonction au scope global si nécessaire
window.showContent = showContent;

window.onload = function () {
    // Charger la dernière section visitée depuis sessionStorage
        const savedSection = sessionStorage.getItem("currentSection");
    
        // Vérifier si la section existe sur cette page
        const sectionExists = savedSection && document.getElementById(savedSection);
    
        if (sectionExists) {
            // Afficher la section sauvegardée
            showContent(savedSection);
        } else {
            // Par défaut, afficher une section disponible (par exemple "start-screen")
            console.warn(`La section "${savedSection}" n'existe pas. Affichage de la section par défaut.`);
            showContent("start-screen");
        }
    // Charger le pseudo depuis localStorage
    const savedPseudo = localStorage.getItem("pseudo");

    if (savedPseudo) {
        // Mettre à jour tous les éléments de classe "pseudo"
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const stats = ["Force", "Intelligence", "Agilité"]; // Tableau de noms de statistiques

    stats.forEach(stat => {
        const input = document.getElementById(stat);
        const display = document.getElementById(`${stat.toLowerCase()}Value`);

        // Récupérer et appliquer la valeur stockée ou définir la valeur par défaut
        const storedValue = sessionStorage.getItem(stat) || 0;
        input.value = storedValue;
        display.textContent = storedValue;

        // Ajouter un écouteur d'événements pour mettre à jour l'affichage et sessionStorage
        input.addEventListener("input", () => {
            display.textContent = input.value;
            sessionStorage.setItem(stat, input.value);
        });
    });
});
