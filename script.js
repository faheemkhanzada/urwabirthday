/**
 * Our Forever Story - Proposal Website Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Loading Screen & Init ---
    const loadingScreen = document.getElementById('loading-screen');
    
    // Create floating hearts for background
    createFloatingParticles();
    
    // Populate the 50 reasons
    populateReasons();

    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
            // Start animations after load
            startTypingEffect();
            initScrollObserver();
            document.body.classList.remove('loading');
        }, 1500); // Give it a moment to show the beautiful loader
    });

    // --- 2. Custom Cursor ---
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.custom-cursor-follower');
    
    // Only run cursor on non-touch devices
    if(window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add a little delay for the follower
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Hover effects on interactive elements
        const interactives = document.querySelectorAll('a, button, .polaroid, .locked-state, .proposal-btn');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // --- 3. Scroll Progress & Observer ---
    const scrollBar = document.getElementById('scroll-bar');
    
    window.addEventListener('scroll', () => {
        // Progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollBar.style.width = scrolled + "%";
    });

    function initScrollObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Optional: unobserve if we only want it to animate once
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
        revealElements.forEach(el => observer.observe(el));
    }

    // --- 4. Floating Particles ---
    function createFloatingParticles() {
        const container = document.getElementById('particles-container');
        const particleCount = window.innerWidth < 768 ? 15 : 30;

        for (let i = 0; i < particleCount; i++) {
            const heart = document.createElement('i');
            heart.classList.add('fa-solid', 'fa-heart', 'floating-heart');
            
            // Random properties
            const size = Math.random() * 15 + 5; // 5px to 20px
            const left = Math.random() * 100; // 0% to 100%
            const duration = Math.random() * 10 + 10; // 10s to 20s
            const delay = Math.random() * 10; // 0s to 10s

            heart.style.fontSize = `${size}px`;
            heart.style.left = `${left}vw`;
            heart.style.animationDuration = `${duration}s`;
            heart.style.animationDelay = `${delay}s`;

            container.appendChild(heart);
        }
    }

    // --- 5. Typing Effect ---
    function startTypingEffect() {
        const textElement = document.getElementById('typing-text');
        const phrases = [
            "My Soulmate",
            "Cutie Pai",
            "My Everything",
            "The Love of My Life"
        ];
        let phraseIndex = 0;
        let letterIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                textElement.innerText = currentPhrase.substring(0, letterIndex - 1);
                letterIndex--;
            } else {
                textElement.innerText = currentPhrase.substring(0, letterIndex + 1);
                letterIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && letterIndex === currentPhrase.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && letterIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500; // Pause before new word
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 1000); // Initial delay
    }

    // Scroll to section
    document.getElementById('begin-journey-btn').addEventListener('click', () => {
        document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' });
    });

    // --- 6. Lightbox Gallery ---
    window.openLightbox = function(src) {
        const lightbox = document.getElementById('lightbox');
        const img = document.getElementById('lightbox-img');
        img.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent scrolling
    };

    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    // Close on click outside
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if(e.target.id === 'lightbox') closeLightbox();
    });

    window.downloadMemories = function() {
        alert('Compiling your beautiful memory album... (This would trigger a ZIP download in production!)');
    };

    // --- 7. Reasons Carousel ---
    function populateReasons() {
        const reasonsList = [
            "Because you bring an undeniable meaning and purpose to my life just by being in it.",
            "The way your sweet smile instantly brightens even my darkest days.",
            "How even our silly little arguments end up making me love you that much more.",
            "Because you are my ultimate safe space and my greatest adventure all at once.",
            "The way you drive me crazy sometimes, yet I wouldn't trade a single precious second with you for the world.",
            "Because of your beautiful heart, Urwa, and the incredible kindness you show to everyone.",
            "How every minute we spend together feels incredibly special, no matter what we are doing.",
            "Because you make me want to be a better person and build a beautiful future together.",
            "The way you hold my hand and make me feel like everything is going to be perfect.",
            "Because simply put, you are my 'Cutie Pai' and my soulmate, today and forever."
        ];

        const grid = document.getElementById('reasons-grid');
        reasonsList.forEach((text, index) => {
            const card = document.createElement('div');
            card.className = 'reason-card glass-card';
            card.innerHTML = `
                <span class="reason-number">#${index + 1}</span>
                <p class="reason-text">"${text}"</p>
            `;
            grid.appendChild(card);
        });

        setupCarousel();
    }

    function setupCarousel() {
        const grid = document.getElementById('reasons-grid');
        const prevBtn = document.getElementById('prev-reason');
        const nextBtn = document.getElementById('next-reason');
        
        let currentIndex = 0;
        const totalCards = 10;
        
        function updateCarousel() {
            // Calculate width based on screen size + margin
            const cardWidth = window.innerWidth > 768 ? 330 : (window.innerWidth - 60);
            grid.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }

        nextBtn.addEventListener('click', () => {
            if (currentIndex < totalCards - 1) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        // Handle resize
        window.addEventListener('resize', updateCarousel);
    }

    // --- 8. Love Counter & Meter ---
    // PLACEHOLDER DATE - User should modify this!
    const startDate = new Date("April 16, 2018 00:00:00").getTime();

    function updateCounter() {
        const now = new Date().getTime();
        const difference = now - startDate;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days;
        document.getElementById('hours').innerText = hours;
        document.getElementById('minutes').innerText = minutes;
        document.getElementById('seconds').innerText = seconds;
    }

    setInterval(updateCounter, 1000);
    updateCounter();

    // Animate Love Meter
    const percentageEl = document.getElementById('love-percentage');
    let pct = 0;
    const targetPct = 1000; // Infinity concept
    
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            const interval = setInterval(() => {
                pct += 10;
                if(pct <= 100) {
                    percentageEl.innerText = pct + '%';
                } else if(pct === 110) {
                    percentageEl.innerText = '∞%';
                    clearInterval(interval);
                }
            }, 50);
            observer.disconnect();
        }
    });
    observer.observe(document.getElementById('stats'));

    // --- 9. Secret Message ---
    const unlockBtn = document.getElementById('unlock-btn');
    const lockedState = document.getElementById('locked-state');
    const unlockedState = document.getElementById('unlocked-state');

    unlockBtn.addEventListener('click', () => {
        lockedState.classList.add('hidden');
        unlockedState.classList.remove('hidden');
    });

    // --- 10. Proposal & Confetti ---
    const btnYes = document.getElementById('btn-yes');
    const btnAbsoluteYes = document.getElementById('btn-absolute-yes');
    const celebrationMsg = document.getElementById('celebration-message');

    function triggerCelebration() {
        // Hide buttons
        document.querySelector('.proposal-buttons').classList.add('hidden');
        
        // Show celebration text
        celebrationMsg.classList.remove('hidden');
        celebrationMsg.classList.add('reveal-up', 'active');

        // Play audio if not playing
        const audio = document.getElementById('bg-music');
        if(audio.paused) {
            audio.play().catch(e => console.log('Audio play failed', e));
            document.getElementById('music-btn').innerHTML = '<i class="fa-solid fa-pause"></i>';
        }

        // Fire realistic confetti
        var duration = 15 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }

    btnYes.addEventListener('click', triggerCelebration);
    btnAbsoluteYes.addEventListener('click', triggerCelebration);

    // Make "Yes" button dodge sometimes (Optional cute feature, disabled for proposal seriousness)
    /*
    btnYes.addEventListener('mouseover', function() {
        this.style.position = 'absolute';
        this.style.top = Math.random() * 80 + '%';
        this.style.left = Math.random() * 80 + '%';
    });
    */

    // --- 11. Audio Control ---
    const musicBtn = document.getElementById('music-btn');
    const audio = document.getElementById('bg-music');

    musicBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            audio.pause();
            musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
        }
    });

    // --- 12. Theme Toggle ---
    const themeBtn = document.getElementById('theme-btn');
    const htmlEl = document.documentElement;

    themeBtn.addEventListener('click', () => {
        htmlEl.classList.toggle('dark-theme');
        if (htmlEl.classList.contains('dark-theme')) {
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    });

    // --- 13. Birthday Surprise ---
    const birthdayBtn = document.getElementById('birthday-btn');
    const birthdayMsg = document.getElementById('birthday-message');

    if (birthdayBtn && birthdayMsg) {
        birthdayBtn.addEventListener('click', () => {
            birthdayBtn.style.display = 'none';
            birthdayMsg.classList.remove('hidden');
            
            // Allow CSS transition to catch up
            setTimeout(() => {
                birthdayMsg.classList.add('reveal-up', 'active');
            }, 50);
            
            // Fire some birthday confetti!
            var duration = 3 * 1000;
            var animationEnd = Date.now() + duration;
            var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
            
            function randomInRange(min, max) { return Math.random() * (max - min) + min; }

            var interval = setInterval(function() {
                var timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) return clearInterval(interval);
                var particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 } }));
            }, 250);
        });
    }
});
