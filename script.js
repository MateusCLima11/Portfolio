
// =========================================
// MENU MOBILE
// =========================================

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
    );
});

// Fecha o menu ao selecionar uma seção

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    });
});

// =========================================
// MODAL DA CERTIFICAÇÃO
// =========================================

const certificationModal = document.querySelector(
    "#certification-modal"
);

const openCertification = document.querySelector(
    "#open-certification"
);

const closeCertification = document.querySelector(
    "#close-certification"
);

const modalOk = document.querySelector("#modal-ok");

// Abre o modal

openCertification.addEventListener("click", () => {
    certificationModal.showModal();
});

// Fecha pelo botão X

closeCertification.addEventListener("click", () => {
    certificationModal.close();
});

// Fecha pelo botão Entendi

modalOk.addEventListener("click", () => {
    certificationModal.close();
});

// Fecha ao clicar fora do conteúdo

certificationModal.addEventListener("click", (event) => {
    if (event.target === certificationModal) {
        certificationModal.close();
    }
});

// =========================================
// ANO AUTOMÁTICO DO RODAPÉ
// =========================================

const currentYear = document.querySelector("#current-year");

currentYear.textContent = new Date().getFullYear();
