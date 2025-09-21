// Login e Dashboard
const loginForm = document.getElementById('loginForm');
const dashboard = document.querySelector('.dashboard');
const loginSection = document.querySelector('.login-section');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Login realizado com sucesso! Bem-vindo à Scale.');
    loginSection.style.display = 'none';
    dashboard.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Simulação de Transferência
function simulateTransfer() {
    alert('Transferência realizada com sucesso! R$ 100 enviados para conta destino.');
}

// Navegação Suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
// ... (Conteúdo anterior) ...

// Feedback tátil para iOS
function hapticFeedback() {
    if ('vibrate' in navigator) {
        navigator.vibrate(50); // Vibração sutil
    }
}

// Adicione onclick nos botões: onclick="hapticFeedback()"