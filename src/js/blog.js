document.addEventListener('DOMContentLoaded', () => {
    const articles = document.querySelectorAll('.card');
    const articlesPerPage = 6; // Quantidade de artigos por página
    const totalArticles = articles.length;
    const totalPages = Math.ceil(totalArticles / articlesPerPage); // Total de páginas
    const paginationContainer = document.getElementById('pagination');
    
    // Função para exibir os artigos da página atual
    function displayArticles(page) {
        const startIndex = (page - 1) * articlesPerPage;
        const endIndex = page * articlesPerPage;

        articles.forEach((article, index) => {
            if (index >= startIndex && index < endIndex) {
                article.style.display = 'block'; // Exibe o artigo
            } else {
                article.style.display = 'none'; // Oculta o artigo
            }
        });
    }

    // Função para gerar a navegação de páginas
    function generatePagination() {
        // Limpa a navegação existente
        paginationContainer.innerHTML = '';

        // Cria os botões de navegação
        for (let i = 1; i <= totalPages; i++) {
            const pageLink = document.createElement('a');
            pageLink.href = '#';
            pageLink.textContent = i;

            // Adiciona o evento de clique
            pageLink.addEventListener('click', (e) => {
                e.preventDefault();
                displayArticles(i);
                updatePagination(i);
            });

            paginationContainer.appendChild(pageLink);
        }
    }

    // Função para atualizar a navegação, marcando a página atual
    function updatePagination(currentPage) {
        const pageLinks = paginationContainer.querySelectorAll('a');

        pageLinks.forEach(link => {
            link.classList.remove('selected'); // Remove a classe 'selected' de todos os links
        });

        pageLinks[currentPage - 1].classList.add('selected'); // Adiciona a classe 'selected' ao link da página atual
    }

    // Exibe os artigos da primeira página e gera a navegação
    displayArticles(1);
    generatePagination();
    updatePagination(1); // Marca a primeira página como selecionada
});

document.getElementById("btn-menu").addEventListener("click", function () {
    const menu = document.querySelector(".nav-container ul");
    const btnMenu = document.getElementById("btn-menu");

    // Alterna o menu ativo
    menu.classList.toggle("active");

    // Verifica se o menu está aberto e altera o SVG para "X"
    if (menu.classList.contains("active")) {
        btnMenu.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="25" viewBox="0 0 40 30" class="custom-menu-icon">
                <line x1="5" y1="1" x2="35" y2="25" stroke="#FF914D" stroke-width="4" />
                <line x1="5" y1="25" x2="35" y2="1" stroke="#FF914D" stroke-width="4" />
            </svg>`;
    } else {
        // Volta para o ícone original
        btnMenu.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="25" viewBox="0 0 40 30" class="custom-menu-icon">
                <rect x="10" width="30" height="4" fill="#FF914D" />
                <rect x="20" y="13" width="50" height="4" fill="#FF914D" />
                <rect x="10" y="26" width="30" height="4" fill="#FF914D" />
            </svg>`;
    }
});

$(document).ready(function() {

    const sections = $('section');
    const navItems = $('.nav-item');
  
    // Evento de rolagem para controle de estilo do cabeçalho
    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();
  
        let activeSectionIndex = 0;
  
        // Altera a sombra do cabeçalho com base na rolagem
        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none'); // Seleciona o header
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)'); // Adiciona sombra
        }
  
        // Verifica qual seção está visível e ativa o item de navegação correspondente
        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 86;
            const sectionBottom = sectionTop + section.outerHeight();
  
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        });
  
        // Atualiza o estado ativo da navegação
        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });
    
    ScrollReveal().reveal('#artigos', {
        origin: 'bottom',    // Vem de baixo
        distance: '100px',   // Percorre 100px
        duration: 1000,      // Dura 2 segundos
        delay: 200,          // Atraso de 500ms
        scale: 0.8,          // Inicia 80% menor
        rotate: { x: 0, y: 90, z: 0 }, // Rotaciona 90° no eixo Y
        opacity: 0,          // Começa invisível
        easing: 'ease-in-out', // Animação suave
        reset: true          // Reanima toda vez que o elemento é exibido
    });
    

});
