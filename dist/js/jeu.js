// Ajouter un événement pour démarrer le jeu
document.getElementById("applyButton").addEventListener("click", () => {
    showContent("game-section");
});

// Fonction pour montrer la content-section sélectionnée et cacher le reste
function showContent(sectionId) {
    // Cacher toutes les content-sections
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(section => section.style.display = "none");
    
    // Montrer la content-section sélectionnée
    document.getElementById(sectionId).style.display = "block";

    // Sauvegarder la section actuelle dans sessionStorage
    sessionStorage.setItem("currentSection", sectionId);
}

window.showContent = showContent;

window.onload = function() {
    const savedSection = sessionStorage.getItem("currentSection");
    if (savedSection) {
        showContent(savedSection);
    } else {
        // Par défaut, afficher l'écran de lancement
        showContent("start-screen");
    }

    // Retrieve the saved pseudo from sessionStorage
    const savedPseudo = sessionStorage.getItem("pseudo");

    // If a pseudo is saved, update all elements with class "pseudo" to display the pseudo
    if (savedPseudo) {
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });
    }

};

