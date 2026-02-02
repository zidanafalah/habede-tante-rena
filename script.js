// Elements
const envelopeContainer = document.getElementById('envelopeContainer');
const envelope = document.querySelector('.envelope');
const openBtn = document.getElementById('openBtn');
const mainContent = document.getElementById('mainContent');
const confettiContainer = document.getElementById('confetti');
const bgMusic = document.getElementById('bgMusic');

// Open envelope
openBtn.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => {
        envelopeContainer.style.display = 'none';
        mainContent.style.display = 'flex';
        bgMusic.play().catch(err => console.log('Music play error:', err));
        createConfetti();
        animatePhotos();
    }, 600);
});

// Create confetti effect
function createConfetti() {
    const colors = ['#FF1744', '#F50057', '#FFD600', '#00E5FF', '#00BCD4', '#FF6D00', '#76FF03'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.opacity = Math.random();
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
            
            confettiContainer.appendChild(confetti);

            // Animate confetti falling
            const duration = Math.random() * 2 + 2;
            const xMove = (Math.random() - 0.5) * 200;
            
            confetti.animate([
                {
                    transform: `translate(0, 0) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform: `translate(${xMove}px, 100vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }, i * 30);
    }
}

// Animate photos on entrance
function animatePhotos() {
    const photos = document.querySelectorAll('.photo-frame img');
    photos.forEach((photo, index) => {
        photo.style.opacity = '0';
        photo.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            photo.style.transition = 'all 0.6s ease-out';
            photo.style.opacity = '1';
            photo.style.transform = 'scale(1)';
        }, 300 + index * 200);
    });
}

// Add floating animation to balloons
function animateBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        const randomDelay = Math.random() * 2;
        balloon.style.setProperty('--rotation', (Math.random() - 0.5) * 20 + 'deg');
        balloon.style.animationDelay = randomDelay + 's';
    });
}

// Initialize balloons
animateBalloons();

// Restart confetti periodically
setInterval(() => {
    if (mainContent.style.display !== 'none') {
        // Create a smaller burst of confetti
        const colors = ['#FF1744', '#F50057', '#FFD600', '#00E5FF', '#00BCD4'];
        const burstCount = 10;
        
        for (let i = 0; i < burstCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.opacity = Math.random();
            
            confettiContainer.appendChild(confetti);

            const duration = Math.random() * 2 + 1.5;
            const xMove = (Math.random() - 0.5) * 150;
            
            confetti.animate([
                {
                    transform: `translate(0, 0) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform: `translate(${xMove}px, 100vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }
    }
}, 4000);

// Add click sound effect (optional - you can customize)
document.addEventListener('click', (e) => {
    if (e.target === openBtn) {
        // Play a click sound if you want to add one
    }
});
