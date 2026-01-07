// Современный скрипт с плавными анимациями
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Сайт загружен');
    
    // Параллакс эффект для шапки
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.main-header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.05}px)`;
        }
    });
    
    // Анимация при наведении на карточки
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = (x - centerX) / 25;
            const rotateX = (centerY - y) / 25;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Плавный скролл для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Анимация появления элементов при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за всеми карточками и отзывами
    document.querySelectorAll('.card, .review-card, .table-container').forEach(el => {
        observer.observe(el);
    });
    
    // Активная страница в навигации
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Десктоп навигация
    document.querySelectorAll('.desktop-nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Мобильная навигация
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('href') === currentPage) {
            item.classList.add('active');
        }
    });
    
    // Тактильный отклик для мобильных
    document.querySelectorAll('.btn, .card, .nav-item').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
    
    // Эффект частиц в шапке
    function createParticles() {
        const header = document.querySelector('.main-header');
        if (!header) return;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: rgba(255, 255, 255, ${Math.random() * 0.3});
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 5}s linear infinite;
                z-index: 1;
            `;
            header.appendChild(particle);
        }
        
        // Добавляем стили для анимации
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(${Math.random() * 100 - 50}px, -100px) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    createParticles();
    
    // Динамическое изменение темы (светлая/темная)
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '🌙';
    themeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        this.innerHTML = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });
    
    document.body.appendChild(themeToggle);
    
    // Стили для темной темы
    const darkThemeStyles = `
        <style>
            .dark-theme {
                background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
                color: #e2e8f0;
            }
            
            .dark-theme .card,
            .dark-theme .review-card,
            .dark-theme .table-container {
                background: rgba(30, 41, 59, 0.7);
                border-color: rgba(255, 255, 255, 0.1);
                color: #e2e8f0;
            }
            
            .dark-theme .form-input,
            .dark-theme .form-select,
            .dark-theme .form-textarea {
                background: rgba(30, 41, 59, 0.5);
                border-color: rgba(255, 255, 255, 0.1);
                color: #e2e8f0;
            }
            
            .dark-theme p,
            .dark-theme .review-text,
            .dark-theme .table td {
                color: #cbd5e1;
            }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', darkThemeStyles);
});