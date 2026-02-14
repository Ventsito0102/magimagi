document.addEventListener('DOMContentLoaded', function() {
    // Елементи
    const loadingScreen = document.getElementById('loading-screen');
    const passwordPopup = document.getElementById('password-popup');
    const mainContent = document.getElementById('main-content');
    const passwordInput = document.getElementById('password-input');
    const loginBtn = document.getElementById('login-btn');
    const errorMsg = document.getElementById('error-msg');
    const videoBtn = document.getElementById('video-btn');
    const videoPopup = document.getElementById('video-popup');
    const closeVideoBtn = document.getElementById('close-video-btn');
    const wishText = document.getElementById('wish-text');
    
    // Правилна парола
    const correctPassword = "8.02.2026";
    
    // Създаване на сърца в background
    createBackgroundHearts();
    
    // Анимация на лоудинг екрана
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            passwordPopup.classList.remove('hidden');
            
            // Добавяне на ефект за показване на попъпа
            passwordPopup.style.animation = 'popupAppear 0.8s ease-out';
            
            // Анимация за сърцата в попъпа
            animatePopupHearts();
        }, 500);
    }, 3000); // Показва лоудинг екрана за 3 секунди
    
    // Функция за създаване на сърца в фона
    function createBackgroundHearts() {
        const backgroundHearts = document.querySelector('.background-hearts');
        const heartsCount = 30;
        
        for (let i = 0; i < heartsCount; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            heart.style.color = `rgba(255, 64, 129, ${Math.random() * 0.3 + 0.1})`;
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.opacity = Math.random() * 0.5 + 0.2;
            heart.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
            heart.style.animationDelay = Math.random() * 5 + 's';
            
            backgroundHearts.appendChild(heart);
        }
    }
    
    // Анимация на сърцата в попъпа
    function animatePopupHearts() {
        const hearts = document.querySelectorAll('.popup-hearts i');
        hearts.forEach((heart, index) => {
            heart.style.animation = `float 3s infinite ease-in-out`;
            heart.style.animationDelay = `${index * 0.5}s`;
        });
    }
    
    // Функция за проверка на паролата
    function checkPassword() {
        const enteredPassword = passwordInput.value.trim();
        
        if (enteredPassword === correctPassword) {
            // Паролата е правилна - показваме ефект и преминаваме към основното съдържание
            showPasswordSuccess();
        } else {
            // Паролата е грешна - показваме съобщение за грешка
            errorMsg.textContent = "Грешна парола! Опитай отново.";
            passwordInput.style.borderColor = '#ff5252';
            passwordInput.style.boxShadow = '0 0 10px #ff5252';
            
            // Анимация за грешна парола
            passwordInput.classList.add('shake');
            setTimeout(() => {
                passwordInput.classList.remove('shake');
            }, 500);
        }
    }
    
    // Ефект при успешен вход
    function showPasswordSuccess() {
        errorMsg.textContent = "";
        passwordInput.style.borderColor = '#4CAF50';
        passwordInput.style.boxShadow = '0 0 15px #4CAF50';
        
        // Анимация за сърцата в попъпа - те стават много и се разпръскват
        const popupContent = document.querySelector('.popup-content');
        const popupHeartsContainer = document.querySelector('.popup-hearts');
        
        // Създаваме много сърца
        for (let i = 0; i < 50; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            heart.style.color = '#ff4081';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.opacity = '1';
            heart.style.transform = 'translate(-50%, -50%)';
            heart.style.zIndex = '1000';
            heart.style.transition = `all ${Math.random() * 0.5 + 0.5}s ease-out`;
            
            popupContent.appendChild(heart);
            
            // Анимираме всяко сърце
            setTimeout(() => {
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 200 + 100;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                heart.style.left = `calc(50% + ${x}px)`;
                heart.style.top = `calc(50% + ${y}px)`;
                heart.style.opacity = '0';
                heart.style.transform = `translate(-50%, -50%) scale(0.5) rotate(${Math.random() * 360}deg)`;
            }, 10);
        }
        
        // Скриваме попъпа и показваме основното съдържание
        setTimeout(() => {
            passwordPopup.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Зареждаме пожеланието
            loadWishText();
        }, 1000);
    }
    
    // Зареждане на пожеланието
    function loadWishText() {
        const wishMessage = `Честит Свети Валентин ❤️!\n\n `;
        
        let index = 0;
        wishText.textContent = '';
        
        function typeWriter() {
            if (index < wishMessage.length) {
                wishText.textContent += wishMessage.charAt(index);
                index++;
                setTimeout(typeWriter, 30);
            }
        }
        
        setTimeout(typeWriter, 1000);
    }
    
    // Показване на видео попапа
    function showVideoPopup() {
        videoPopup.classList.remove('hidden');
        videoPopup.style.animation = 'popupAppear 0.8s ease-out';
        
        // Анимация за сърца в видео попапа
        animateVideoPopupHearts();
    }
    
    // Анимация за сърца в видео попапа
    function animateVideoPopupHearts() {
        const videoContent = document.querySelector('.video-content');
        
        // Създаваме няколко сърца
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 15 + 5 + 'px';
            heart.style.color = '#ff4081';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.opacity = Math.random() * 0.5 + 0.3;
            heart.style.animation = `float ${Math.random() * 5 + 3}s infinite ease-in-out`;
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.zIndex = '1';
            
            videoContent.appendChild(heart);
        }
    }
    
    // Скриване на видео попапа
    function hideVideoPopup() {
        videoPopup.classList.add('hidden');
    }
    
    // Добавяне на анимация "shake" за инпут полетата
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .shake {
            animation: shake 0.5s;
        }
    `;
    document.head.appendChild(style);
    
    // Слушатели за събития
    loginBtn.addEventListener('click', checkPassword);
    
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    videoBtn.addEventListener('click', showVideoPopup);
    
    closeVideoBtn.addEventListener('click', hideVideoPopup);
    
    videoPopup.addEventListener('click', function(e) {
        if (e.target === videoPopup) {
            hideVideoPopup();
        }
    });
    
    // Добавяне на hover ефекти за сърцата в галерията
    const heartItems = document.querySelectorAll('.heart-item');
    heartItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.boxShadow = '0 0 20px #ff4081';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Инициализация на анимации при зареждане
    setTimeout(() => {
        document.body.style.overflow = 'auto';
    }, 3500);
});