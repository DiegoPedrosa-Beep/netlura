// Funcionalidade de Dark/Light Mode

// Elementos do DOM
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Chave para armazenar a preferência do usuário
const THEME_KEY = 'netflix-theme';

// Função para detectar a preferência de tema do sistema
function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Função para obter o tema salvo ou usar o do sistema
function getStoredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    return stored || getSystemTheme();
}

// Função para aplicar o tema
function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    updateThemeButton(theme);
    localStorage.setItem(THEME_KEY, theme);
}

// Função para atualizar o ícone do botão
function updateThemeButton(theme) {
    if (theme === 'dark') {
        themeToggle.textContent = '☀️';
        themeToggle.title = 'Modo claro';
    } else {
        themeToggle.textContent = '🌙';
        themeToggle.title = 'Modo escuro';
    }
}

// Função para alternar entre os temas
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

// Event listener para o botão de toggle
themeToggle.addEventListener('click', toggleTheme);

// Aplicar o tema ao carregar a página
applyTheme(getStoredTheme());
