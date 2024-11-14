// Fonction pour montrer la content-section sélectionnée et cacher le reste
function showContent(sectionId) {
    // Cacher toutes les content-sections
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(section => section.style.display = "none");
    
    // Montrer la content-section sélectionnée
    document.getElementById(sectionId).style.display = "block";

    // Sauvegarder la section actuelle dans sessionStorage
    sessionStorage.setItem("currentSection", sectionId);
};

// Fonction appelée au chargement de la page
// Fonction pour appliquer le pseudo dans l'histoire
function applyPseudo() {
    // Prendre la valeur du pseudo dans l'input
    const pseudo = document.getElementById("pseudoInput").value;
    
    // Mettre à jour tous les éléments avec l'id "pseudo"
    document.querySelectorAll(".pseudo").forEach(element => {
        element.textContent = pseudo;
    });
    
    // Sauvegarder le pseudo dans sessionStorage
    sessionStorage.setItem("pseudo", pseudo);
};

window.onload = function() {

    // Récupérer l'identifiant de la section sauvegardée dans sessionStorage
    const savedSection = sessionStorage.getItem("currentSection");

    // Si une section est sauvegardée, l'afficher; sinon, afficher la section 'Accueil' par défaut
    if (savedSection) {
        showContent(savedSection);
    } else {
        showContent("Accueil");
    }

    // Récupérer le pseudo sauvegardé dans sessionStorage
    const savedPseudo = sessionStorage.getItem("pseudo");

    // Si un pseudo est sauvegardé, mettre à jour tous les éléments avec l'id "pseudo" pour afficher ce pseudo
    if (savedPseudo) {
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });
    }


    // Si ce code n'existe pas, alors il n'est pas possible de clicker sur "Entrer" pour valider le pseudo et afficher directement la section Histoire
    // Ajouter un écouteur d'événement pour la soumission du formulaire
    document.getElementById("pseudoForm").addEventListener("submit", function(event) {
        event.preventDefault(); // Empêcher le comportement par défaut de soumission du formulaire
        applyPseudo(); // Appeler la fonction pour appliquer et sauvegarder le pseudo
        showContent("Histoire"); // Afficher la section 'Histoire'
    });
};