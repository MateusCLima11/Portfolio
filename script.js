// =========================================
// TEMA (BAUNILHA / MODO ESCURO)
// =========================================

const THEME_STORAGE_KEY = "portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");

const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

const getInitialTheme = () => {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        return saved === "dark" || saved === "light" ? saved : getSystemTheme();
    } catch (_) {
        return getSystemTheme();
    }
};

const applyTheme = (theme, save = false) => {
    const isDark = theme === "dark";

    if (isDark) {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }

    if (save) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (_) {}
    }

    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Ativar tema baunilha" : "Ativar modo escuro"
        );
        themeToggle.textContent = isDark ? "Baunilha" : "Escuro";
    }
};

applyTheme(getInitialTheme(), false);

themeToggle?.addEventListener("click", () => {
    const currentIsDark =
        document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(currentIsDark ? "light" : "dark", true);
});

window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {
        try {
            if (!localStorage.getItem(THEME_STORAGE_KEY)) {
                applyTheme(event.matches ? "dark" : "light", false);
            }
        } catch (_) {
            applyTheme(event.matches ? "dark" : "light", false);
        }
    });

// =========================================
// MENU MOBILE
// =========================================

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("active") ?? false;

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
    );
});

// Fecha o menu ao selecionar uma seção
navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", "Abrir menu");
    });
});

// =========================================
// MODAL DA CERTIFICAÇÃO
// =========================================

const certificationModal = document.querySelector("#certification-modal");
const openCertification = document.querySelector("#open-certification");
const closeCertification = document.querySelector("#close-certification");
const modalOk = document.querySelector("#modal-ok");

// Abre o modal
openCertification?.addEventListener("click", () => {
    certificationModal?.showModal();
});

// Fecha pelo botão X
closeCertification?.addEventListener("click", () => {
    certificationModal?.close();
});

// Fecha pelo botão Entendi (se existir no HTML)
modalOk?.addEventListener("click", () => {
    certificationModal?.close();
});

// Fecha ao clicar fora do conteúdo
certificationModal?.addEventListener("click", (event) => {
    if (event.target === certificationModal) {
        certificationModal.close();
    }
});

// =========================================
// ANO AUTOMÁTICO DO RODAPÉ
// =========================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}