// Lógica dos Flip Cards (Conhecimentos)
const cards = document.querySelectorAll('.flip-card');

cards.forEach(card => {
    card.addEventListener('click', function() {
        this.classList.toggle('is-flipped');
    });
});

// Lógica do Modal de Certificados
const modal = document.getElementById('modal-certificado');

function abrirModal() {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Impede o fundo de rolar
}

function fecharModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Volta a permitir rolagem
}

// Fechar o modal se o usuário clicar fora da caixa do certificado
window.onclick = function(event) {
    if (event.target === modal) {
        fecharModal();
    }
}