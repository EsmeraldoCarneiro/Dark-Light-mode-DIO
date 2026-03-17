# 🌓 Dark & Light Mode Select - JS

Este projeto é uma aplicação interativa desenvolvida para o desafio de manipulação de DOM da **DIO (Digital Innovation One)**. Ele demonstra como criar um alternador de temas dinâmico, garantindo uma transição suave e uma interface moderna.

## 🧠 Aprendizados e Desafios Técnicos

Como Analista e Desenvolvedor, este projeto proporcionou insights valiosos sobre a arquitetura front-end:

### 1\. Resolução de Caminhos (Paths)

Durante o desenvolvimento, identifiquei e corrigi o erro `ERR_FILE_NOT_FOUND`.

  * **Causa:** Inconsistência na nomenclatura de arquivos (singular vs plural) e caminhos relativos no HTML.
  * **Solução:** Padronização da estrutura de diretórios e ajuste das referências para `./assets/js/scripts.js` e `./assets/css/styles.css`.

### 2\. UI/UX e Micro-interações

Para tornar a interface mais "atraente" que a versão básica, implementei:

  * **Feedback Visual:** Uso de `transform: scale(1.05)` no hover do botão para indicar interatividade.
  * **Profundidade:** Aplicação de `box-shadow` para criar hierarquia visual.
  * **Fadiga Visual:** Troca de cores abruptas por transições lineares de `0.4s`.

-----

## 🛠️ Tecnologias Utilizadas

  * **HTML5:** Estrutura semântica e acessibilidade (`aria-label`).
  * **CSS3:** Variáveis nativas (`:root`), Flexbox para centralização e Google Fonts (Quicksand).
  * **JavaScript:** Manipulação de eventos (`addEventListener`) e gerenciamento de classes com `classList.toggle`.

-----

## 📂 Estrutura de Pastas

A organização segue as boas práticas de separação de responsabilidades:

```text
D:\DarkLightModeDIO\
├── index.html          # Estrutura principal
└── assets\             # Recursos estáticos
    ├── css\
    │   └── styles.css  # Estilização e Variáveis de Tema
    └── js\
        └── scripts.js  # Lógica de manipulação de DOM
```

-----

## 🚀 Como Executar o Projeto

Este é um projeto **Front-end Puro**, portanto não requer Node.js ou comandos de terminal para rodar:

1.  Faça o download ou clone este repositório.
2.  Navegue até a pasta raiz do projeto.
3.  Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox).
4.  **Dica:** Utilize a extensão **Live Server** no VS Code para visualizar as alterações em tempo real.

-----

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se à vontade para usar e estudar

-----

**Desenvolvido com ☕ por [Esmeraldo Junior](https://github.com/ESMERALDOJr)** *Transformando lógica em interfaces atraentes. rsrsrsrsrsr*
