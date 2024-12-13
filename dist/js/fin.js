const accueil = document.querySelector("body");

accueil.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "../html/index.html";
});
