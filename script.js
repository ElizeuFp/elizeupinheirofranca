// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // --- ALTERNÂNCIA DE TEMA ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.textContent = isDark ? '☀️' : '🌓';
    });

    // --- FORMULÁRIO DE CONTATO ---
    const form = document.getElementById('form-contato');
    const msgDiv = document.getElementById('form-mensagem');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio real (simulação)

        // Obtém valores dos campos
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação
        if (nome === '' || email === '' || mensagem === '') {
            exibirMensagem('Por favor, preencha todos os campos.', 'erro');
            return;
        }

        // Validação simples de e-mail
        const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        if (!emailRegex.test(email)) {
            exibirMensagem('Por favor, informe um e-mail válido (exemplo@dominio.com).', 'erro');
            return;
        }

        // Se tudo ok, simula envio
        exibirMensagem('Mensagem enviada com sucesso!', 'sucesso');
        form.reset(); // Limpa os campos
    });

    function exibirMensagem(texto, tipo) {
        msgDiv.textContent = texto;
        msgDiv.className = 'mensagem ' + tipo;
        // Remove a mensagem após 5 segundos
        setTimeout(() => {
            msgDiv.textContent = '';
            msgDiv.className = 'mensagem';
        }, 5000);
    }

    // --- NAVEGAÇÃO SUAVE (opcional, mas boa prática) ---
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href'); // ex: "#sobre"
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offset = 70; // altura do menu fixo
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});