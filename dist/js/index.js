// Fonction pour montrer les content-section selectionnée et cacher le reste
function showContent(sectionId) {
    // Cacher toutes les content-section
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.style.display = 'none');
    
    // Montrer les sections content-section selectionée
    document.getElementById(sectionId).style.display = 'block';
}

window.onload = function() {
    showContent('Accueil');

}

// Fonction pour appliquer le pseudo dans l'histoire
function applyPseudo() {
    // Prend les input pseudo (value)
    const pseudo = document.getElementById("pseudoInput").value;

    // Selectionne tous les elements avec l'id "pseudo" et met à jour leurs contenus
    document.querySelectorAll("#pseudo").forEach(element => {
        element.textContent = pseudo;
    });
}