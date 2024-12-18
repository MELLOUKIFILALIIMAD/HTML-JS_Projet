/**
 * @constant
 * @example
 * Clicker n'importe où => Retour à la page index.html
 */
const accueil = document.querySelector("body");

accueil.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "../html/index.html";
});
