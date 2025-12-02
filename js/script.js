// Carrusel para permanente.html
let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const total = items.length;

function showItem(index) {
    items.forEach(item => item.classList.remove('active'));
    if(items[index]) items[index].classList.add('active');
}

document.getElementById('next')?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % total;
    showItem(currentIndex);
});

document.getElementById('prev')?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + total) % total;
    showItem(currentIndex);
});

// Inicializar carrusel
showItem(currentIndex);

// Menú lateral (resaltado activo)
const menuItems = document.querySelectorAll('.menu li');
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});


// Acordeón de consultas resueltas
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const question = item.querySelector('.accordion-question');
    const answer = item.querySelector('.accordion-answer');

    question.addEventListener('click', () => {
        const isOpen = answer.style.display === 'block';
        // Cierra todos los demás
        document.querySelectorAll('.accordion-answer').forEach(ans => ans.style.display = 'none');
        if (!isOpen) {
            answer.style.display = 'block';
        }
    });
});


// Actualizar el nombre de la sección en el header al hacer clic en el menú
// Actualizar nombre de sección al hacer clic en el menú
const sectionName = document.querySelector('.section-name');
const menuLinks = document.querySelectorAll('.menu li, .menu li a');

menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        let text = link.textContent || link.innerText;
        sectionName.textContent = text;

        if(link.tagName === 'A'){
            window.location.href = link.getAttribute('href');
        }
    });
});

// Inicializar el nombre del header al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    const activeMenuItem = document.querySelector('.menu li.active');
    if(activeMenuItem){
        sectionName.textContent = activeMenuItem.textContent.trim();
    }
});



// Acordeón de noticias
const newsItems = document.querySelectorAll('.news-item');

newsItems.forEach(item => {
    const title = item.querySelector('.news-title');
    const content = item.querySelector('.news-content');

    title.addEventListener('click', () => {
        const isOpen = content.style.display === 'block';
        // Cierra todas las demás noticias
        document.querySelectorAll('.news-content').forEach(c => c.style.display = 'none');
        if (!isOpen) {
            content.style.display = 'block';
        }
    });
});
