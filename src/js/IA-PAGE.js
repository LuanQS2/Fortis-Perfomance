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





