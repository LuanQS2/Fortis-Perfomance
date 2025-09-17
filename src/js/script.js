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


let currentSlide = 0;

function moveSlide(direction) {
    const slides = document.querySelector('.slides');
    const totalSlides = document.querySelectorAll('.slide').length;

    currentSlide += direction;

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Função de autoplay
function startAutoPlay() {
    setInterval(() => {
        moveSlide(1);
    }, 7000); // 1000ms = 1 segundo
}

// Inicializa o autoplay ao carregar o script
startAutoPlay();


const toggles = document.querySelectorAll('.faq-toggle');

toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const faqItem = toggle.closest('.faq-item'); // Seleciona o .faq-item mais próximo
        const content = faqItem.querySelector('.faq-content'); // Seleciona o .faq-content dentro do .faq-item

        if (content.style.display === 'block') {
            content.style.display = 'none';
            toggle.innerHTML = '<i class="bi bi-chevron-down"></i>';
            faqItem.classList.remove('active'); // Remove a classe 'active' para voltar à cor padrão
        } else {
            content.style.display = 'block';
            toggle.innerHTML = '<i class="bi bi-dash"></i>';
            faqItem.classList.add('active'); // Adiciona a classe 'active' para mudar a cor
        }
    });
});


const slides = document.getElementById('slide-carousel');
const slideCount = slides.children.length;
let currentIndex = 0;

function changeSlide() {
    currentIndex = (currentIndex + 1) % slideCount;
    const offset = -currentIndex * 100; // Desloca 100% por slide
    slides.style.transform = `translateX(${offset}%)`;
}

// Altere o slide a cada 5 segundos
setInterval(changeSlide, 5000);