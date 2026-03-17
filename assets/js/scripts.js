/**
 * Função principal que coordena as mudanças
 */
function changeMode() {
    changeClasses(); // Gerencia a estética
    changeText();    // Gerencia o conteúdo
}

/**
 * Alterna a classe 'dark-mode' em todos os elementos selecionados.
 * O método .toggle() adiciona a classe se ela não existir, e remove se existir.
 */
function changeClasses() {
    button.classList.toggle(darkModeClass);
    h1.classList.toggle(darkModeClass);
    body.classList.toggle(darkModeClass);
    footer.classList.toggle(darkModeClass);
}

/**
 * Lógica para trocar os textos da página com base na presença da classe.
 */
function changeText() {
    const lightMode = 'Light Mode';
    const darkMode = 'Dark Mode';

    // Se o corpo da página estiver no modo escuro
    if (body.classList.contains(darkModeClass)) {
        button.innerHTML = lightMode; // O botão passa a oferecer o modo claro
        h1.innerHTML = darkMode + ' ON';
        return; // Sai da função
    }

    // Se estiver no modo claro
    button.innerHTML = darkMode;
    h1.innerHTML = lightMode + ' ON';
}

// Definição das constantes e seleção de elementos do DOM
const darkModeClass = 'dark-mode';
const button = document.getElementById('mode-selector');
const h1 = document.getElementById('page-title');
const body = document.getElementsByTagName('body')[0]; // Pega o primeiro elemento 'body'
const footer = document.getElementsByTagName('footer')[0];

// Ouvinte de evento: dispara a função ao clicar no botão
button.addEventListener('click', changeMode);