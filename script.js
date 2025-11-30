// Генерация случайного ID пользователя
function generateUserId() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Генерация случайных значений статистики
function generateStats() {
    return {
        crimes: Math.floor(Math.random() * 1000) + 50,
        victims: Math.floor(Math.random() * 500) + 20,
        rating: Math.floor(Math.random() * 10000) + 1000
    };
}

// Форматирование времени последней активности
function getLastActivity() {
    const hours = Math.floor(Math.random() * 24);
    const minutes = Math.floor(Math.random() * 60);
    return `Сегодня ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// Анимация счетчиков
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('ru-RU');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('ru-RU');
        }
    }, 16);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Воспроизведение фоновой музыки
    const backgroundMusic = document.getElementById('backgroundMusic');
    if (backgroundMusic) {
        backgroundMusic.volume = 0.2; // Установка низкой громкости (20%)
        backgroundMusic.play().catch(error => {
            // Автовоспроизведение может быть заблокировано браузером
            console.log('Автовоспроизведение заблокировано браузером');
        });
    }
    
    // Установка ID пользователя
    document.getElementById('userId').textContent = '69';

    // Установка фиксированных значений статистики
    const stats = {
        crimes: 845,
        victims: 109,
        rating: 1
    };
    
    // Анимация счетчиков
    const crimesElement = document.getElementById('crimesCount');
    const victimsElement = document.getElementById('victimsCount');
    const ratingElement = document.getElementById('rating');

    setTimeout(() => {
        animateCounter(crimesElement, stats.crimes);
    }, 300);

    setTimeout(() => {
        animateCounter(victimsElement, stats.victims);
    }, 600);

    setTimeout(() => {
        animateCounter(ratingElement, stats.rating);
    }, 900);

    // Установка времени последней активности
    document.getElementById('lastActivity').textContent = getLastActivity();

    // Добавление эффекта при наведении на карточки
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });


    // Добавление эффекта печатания для имени пользователя (опционально)
    const usernameElement = document.querySelector('.username');
    if (usernameElement) {
        const originalText = usernameElement.textContent;
        usernameElement.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < originalText.length) {
                usernameElement.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 500);
    }

    // Плавное появление элементов
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.detail-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Обработка навигации
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Удаление активного класса у всех ссылок
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // Добавление активного класса к текущей ссылке
        this.classList.add('active');
    });
});

// Интерактивная анимация курсора на фоне
document.addEventListener('DOMContentLoaded', function() {
    const cursorGlow = document.getElementById('cursorGlow');
    const container = document.querySelector('.container');
    const profileCard = document.querySelector('.profile-card');
    
    if (!cursorGlow) return;
    
    document.addEventListener('mousemove', function(e) {
        const x = e.clientX;
        const y = e.clientY;
        
        // Проверяем, находится ли курсор вне контейнера профиля
        const containerRect = container.getBoundingClientRect();
        const isOutsideContainer = 
            x < containerRect.left || 
            x > containerRect.right || 
            y < containerRect.top || 
            y > containerRect.bottom;
        
        if (isOutsideContainer) {
            cursorGlow.style.left = x + 'px';
            cursorGlow.style.top = y + 'px';
            cursorGlow.classList.add('active');
        } else {
            cursorGlow.classList.remove('active');
        }
    });
    
    document.addEventListener('mouseleave', function() {
        cursorGlow.classList.remove('active');
    });
    
    // Обработка клика на плавающие картинки
    const floatingImages = document.querySelectorAll('.floating-image');
    floatingImages.forEach(image => {
        image.addEventListener('click', function() {
            this.classList.add('hidden');
            // Можно добавить звуковой эффект или другую анимацию здесь
        });
    });
});

