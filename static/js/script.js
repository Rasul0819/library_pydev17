// // Анимация карточек при загрузке
// document.addEventListener('DOMContentLoaded', () => {
//     const cards = document.querySelectorAll('.kitap-card');
    
//     cards.forEach((card, index) => {
//         card.style.animationDelay = `${index * 0.1}s`;
//     });
// });

// // Поиск в реальном времени (опционально)
// const searchInput = document.querySelector('input[type="search"]');
// const bookCards = document.querySelectorAll('.kitap-card');

// if (searchInput) {
//     searchInput.addEventListener('input', (e) => {
//         const searchTerm = e.target.value.toLowerCase();
        
//         bookCards.forEach(card => {
//             const title = card.querySelector('a').textContent.toLowerCase();
            
//             if (title.includes(searchTerm)) {
//                 card.style.display = 'block';
//                 card.style.animation = 'fadeInUp 0.4s ease';
//             } else {
//                 card.style.display = 'none';
//             }
//         });
//     });
// }

// // Плавная прокрутка
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//     anchor.addEventListener('click', function (e) {
//         e.preventDefault();
//         const target = document.querySelector(this.getAttribute('href'));
//         if (target) {
//             target.scrollIntoView({
//                 behavior: 'smooth',
//                 block: 'start'
//             });
//         }
//     });
// });

// // Lazy loading для изображений
// const images = document.querySelectorAll('.kitap-card img');

// const imageObserver = new IntersectionObserver((entries, observer) => {
//     entries.forEach(entry => {
//         if (entry.isIntersecting) {
//             const img = entry.target;
//             img.style.opacity = '0';
//             img.style.transition = 'opacity 0.5s ease';
            
//             img.addEventListener('load', () => {
//                 img.style.opacity = '1';
//             });
            
//             observer.unobserve(img);
//         }
//     });
// }, {
//     rootMargin: '50px'
// });

// images.forEach(img => {
//     imageObserver.observe(img);
// });

// // Добавление эффекта при клике на карточку
// bookCards.forEach(card => {
//     card.addEventListener('click', function(e) {
//         this.style.transform = 'scale(0.95)';
//         setTimeout(() => {
//             this.style.transform = '';
//         }, 200);
//     });
// });

// // Показать/скрыть кнопку "Наверх" при прокрутке
// const createScrollTopButton = () => {
//     const button = document.createElement('button');
//     button.innerHTML = '↑';
//     button.className = 'scroll-top-btn';
//     button.style.cssText = `
//         position: fixed;
//         bottom: 30px;
//         right: 30px;
//         width: 50px;
//         height: 50px;
//         border-radius: 50%;
//         background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//         color: white;
//         border: none;
//         font-size: 24px;
//         cursor: pointer;
//         display: none;
//         box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
//         transition: all 0.3s ease;
//         z-index: 1000;
//     `;
    
//     document.body.appendChild(button);
    
//     window.addEventListener('scroll', () => {
//         if (window.pageYOffset > 300) {
//             button.style.display = 'block';
//         } else {
//             button.style.display = 'none';
//         }
//     });
    
//     button.addEventListener('click', () => {
//         window.scrollTo({
//             top: 0,
//             behavior: 'smooth'
//         });
//     });
    
//     button.addEventListener('mouseenter', () => {
//         button.style.transform = 'scale(1.1)';
//     });
    
//     button.addEventListener('mouseleave', () => {
//         button.style.transform = 'scale(1)';
//     });
// };

// createScrollTopButton();


// Простая анимация появления карточек
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".kitap-card");
    cards.forEach((card, index) => {
        card.classList.add("fade-in");
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Фокус на поиске при загрузке страницы
window.onload = () => {
    const searchInput = document.querySelector('input[type="search"]');
    if (searchInput) searchInput.focus();
};
