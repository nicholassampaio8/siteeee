const themeToggleButton = document.getElementById('theme-toggle');

// Verifica se o tema já foi salvo no localStorage
if(localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggleButton.textContent = 'Modo Claro'; // Mudando o texto do botão
}

// Alterna entre os modos claro e escuro
themeToggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeToggleButton.textContent = 'Modo Claro';
        localStorage.setItem('theme', 'dark');  // Salva a escolha no localStorage
    } else {
        themeToggleButton.textContent = 'Modo Escuro';
        localStorage.setItem('theme', 'light'); // Salva a escolha no localStorage
    }
});