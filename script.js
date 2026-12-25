/* =========================================
   Christmas Love Story - Oliver & Xin
   ========================================= */

// =========================================
// Snow Effect
// =========================================
class SnowEffect {
    constructor() {
        this.canvas = document.getElementById('snowCanvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.snowflakes = [];
        this.maxFlakes = 150;

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.createSnowflakes();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createSnowflakes() {
        for (let i = 0; i < this.maxFlakes; i++) {
            this.snowflakes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 4 + 1,
                speed: Math.random() * 2 + 0.5,
                wind: Math.random() * 0.5 - 0.25,
                opacity: Math.random() * 0.6 + 0.4
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.snowflakes.forEach(flake => {
            this.ctx.beginPath();
            this.ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
            this.ctx.fill();

            flake.y += flake.speed;
            flake.x += flake.wind + Math.sin(flake.y * 0.01) * 0.5;

            if (flake.y > this.canvas.height) {
                flake.y = -10;
                flake.x = Math.random() * this.canvas.width;
            }

            if (flake.x > this.canvas.width) {
                flake.x = 0;
            } else if (flake.x < 0) {
                flake.x = this.canvas.width;
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// =========================================
// Music Controller (Direct MP3 path + Cache Buster)
// =========================================
class MusicController {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.btn = document.getElementById('musicToggle');
        if (!this.audio || !this.btn) return;
        this.icon = this.btn.querySelector('.music-icon');
        this.isPlaying = false;

        // Force direct audio URL with cache-buster
        const songUrl = 'all-i-want-for-christmas-is-you-official-video.mp3?v=2026';
        this.audio.removeAttribute('src');
        this.audio.innerHTML = '';
        this.audio.src = songUrl;
        this.audio.loop = true;
        this.audio.volume = 0.55;
        this.audio.load();

        this.btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });

        this.tryAutoPlay();

        // Retry until user interacts
        this.retryInterval = setInterval(() => {
            if (!this.isPlaying) this.tryAutoPlay();
            else clearInterval(this.retryInterval);
        }, 1200);

        // Unlock audio on any touch/click/key
        const unlock = () => {
            if (!this.isPlaying) this.play();
        };
        document.addEventListener('pointerdown', unlock);
        document.addEventListener('click', unlock);
        document.addEventListener('touchstart', unlock, { passive: true });
        document.addEventListener('keydown', unlock);
    }

    tryAutoPlay() {
        this.audio.volume = 0.55;
        const playPromise = this.audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.btn.classList.add('playing');
                if (this.icon) this.icon.textContent = '♫';
                if (this.retryInterval) clearInterval(this.retryInterval);
            }).catch(() => {});
        }
    }

    toggle() {
        if (this.isPlaying) this.pause();
        else this.play();
    }

    play() {
        this.audio.volume = 0.55;
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.btn.classList.add('playing');
            if (this.icon) this.icon.textContent = '♫';
        }).catch(() => {});
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.btn.classList.remove('playing');
        if (this.icon) this.icon.textContent = '🔇';
    }
}

// =========================================
// Section Navigation (Bulletproof)
// =========================================
let isTransitioning = false;

function showSection(nextSection) {
    if (!nextSection) return;

    document.querySelectorAll('.section').forEach(s => {
        if (s !== nextSection) {
            s.classList.remove('active');
            s.style.display = 'none';
            s.style.animation = '';
            s.style.opacity = '';
        }
    });

    nextSection.style.display = 'flex';
    nextSection.style.opacity = '1';
    nextSection.classList.add('active');
    nextSection.style.animation = 'fadeIn 0.55s ease forwards';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToSection(sectionId) {
    const nextSection = document.getElementById(sectionId);
    if (!nextSection) return;

    const currentSection = document.querySelector('.section.active');

    if (!currentSection || currentSection === nextSection) {
        showSection(nextSection);
        return;
    }

    if (isTransitioning) return;
    isTransitioning = true;

    currentSection.style.animation = 'fadeOut 0.35s ease forwards';

    setTimeout(() => {
        showSection(nextSection);
        isTransitioning = false;
    }, 350);
}

// =========================================
// Photo Gallery
// =========================================
const mockPhotos = {
    'prep-photo-1': {
        src: 'image_asset/1 jpg.jpg',
        caption: 'The face I fell for 🤭'
    },
    'prep-photo-2': {
        src: 'image_asset/2 jpg.jpg',
        caption: 'The eyes I got lost in 😉'
    },
    'prep-photo-3': {
        src: 'image_asset/3 jpg.jpg',
        caption: 'The week I tried so hard to get your attention ✨'
    },

    'workshop-photo-1': {
        src: 'image_asset/4 jpg.jpg',
        caption: '8 hours of playing MMV together 🎮💫'
    },
    'workshop-photo-2': {
        src: 'image_asset/5 jpg.jpg',
        caption: 'Flirting and cute names all night 🤭'
    },
    'workshop-photo-3': {
        src: 'image_asset/6 jpg.jpg',
        caption: 'Both of us falling asleep on call 🌙❤️'
    },

    'after-photo-1': {
        src: 'image_asset/4 jpg.jpg',
        caption: 'Staying on call for 24h and more 📞♾️'
    },
    'after-photo-2': {
        src: 'image_asset/5 jpg.jpg',
        caption: 'Always telling each other “I love you” ❤️'
    },
    'after-photo-3': {
        src: 'image_asset/6 jpg.jpg',
        caption: 'My soulmate — beyond infinity ♾️'
    },

    'gift-14': {
        src: 'image_asset/5 jpg.jpg',
        caption: 'With all my heart, Oliver ❤️'
    },
    'gift-15': {
        src: 'image_asset/6 jpg.jpg',
        caption: 'Merry Christmas 2026, Xin 🎄'
    }
};

function initPhotoGallery() {
    const photoFrames = document.querySelectorAll('.photo-frame, .polaroid, .gift-card');
    photoFrames.forEach(frame => {
        frame.addEventListener('click', () => revealPhoto(frame));
    });
}

function revealPhoto(frame) {
    if (frame.classList.contains('revealed')) return;

    const photoId = frame.id;
    const photoData = mockPhotos[photoId];
    if (!photoData) return;

    const img = frame.querySelector('img');
    const placeholder = frame.querySelector('.photo-placeholder');

    if (img) {
        img.src = photoData.src;
        img.classList.remove('hidden');
        img.style.display = 'block';

        const caption = frame.querySelector('.photo-caption, .polaroid-caption');
        if (caption && photoData.caption) caption.textContent = photoData.caption;

        img.onload = () => {
            if (placeholder) placeholder.style.display = 'none';
            frame.classList.add('revealed');
            createSparkles(frame);
        };

        img.onerror = () => {
            frame.classList.add('revealed');
            if (placeholder) {
                placeholder.style.display = 'flex';
                placeholder.innerHTML = `
                    <span class="placeholder-icon">❤️</span>
                    <span class="placeholder-text">Our special moment with Xin</span>
                `;
            }
        };

        if (img.complete && img.naturalWidth > 0) {
            img.onload();
        }
    }
}

function createSparkles(element) {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            pointer-events: none;
            font-size: ${Math.random() * 20 + 10}px;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            z-index: 2000;
            animation: sparkleAnim 1s ease forwards;
        `;
        sparkle.textContent = ['✨', '⭐', '💫', '❄️'][Math.floor(Math.random() * 4)];
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
}

const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnim {
        0% { opacity: 1; transform: scale(0) translateY(0); }
        50% { opacity: 1; transform: scale(1.2) translateY(-20px); }
        100% { opacity: 0; transform: scale(0.5) translateY(-50px); }
    }
`;
document.head.appendChild(sparkleStyle);

// =========================================
// Quiz System
// =========================================
let selectedAnswers1 = new Set();
const correctAnswers1 = new Set(['MMV']);

const quiz1Options = [
    { answer: 'MM2', icon: '🎮', label: 'MM2' },
    { answer: 'MMV', icon: '💫', label: 'MMV' },
    { answer: 'TikTok', icon: '📱', label: 'TikTok' }
];

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function initQuiz1() {
    const container = document.getElementById('quiz-1-options');
    if (!container) return;
    container.innerHTML = '';

    shuffleArray(quiz1Options).forEach(option => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'quiz-option';
        button.dataset.answer = option.answer;
        button.onclick = function () { selectQuiz1Option(this); };
        button.innerHTML = `<span class="option-icon">${option.icon}</span><span class="option-label">${option.label}</span>`;
        container.appendChild(button);
    });
}

function selectQuiz1Option(button) {
    const answer = button.dataset.answer;

    if (selectedAnswers1.has(answer)) {
        selectedAnswers1.delete(answer);
        button.classList.remove('selected');
    } else {
        selectedAnswers1.clear();
        document.querySelectorAll('#quiz-1 .quiz-option').forEach(btn => btn.classList.remove('selected'));
        selectedAnswers1.add(answer);
        button.classList.add('selected');
    }

    const feedback = document.getElementById('quiz-1-feedback');
    if (feedback) {
        feedback.textContent = '';
        feedback.className = 'quiz-feedback';
    }
}

function submitQuiz1() {
    const feedback = document.getElementById('quiz-1-feedback');
    if (!feedback) return;

    if (selectedAnswers1.size !== 1) {
        feedback.textContent = 'Please select one answer! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-1 .quiz-card'));
        return;
    }

    const isCorrect =
        selectedAnswers1.size === correctAnswers1.size &&
        [...selectedAnswers1].every(answer => correctAnswers1.has(answer));

    if (isCorrect) {
        feedback.textContent = 'Good job gorgeous! 🤭✨ You know exactly where our story began — MMV 💫';
        feedback.className = 'quiz-feedback success';

        setTimeout(() => {
            const quiz1 = document.getElementById('quiz-1');
            const r1 = document.getElementById('reward-section-1');
            const r1r = document.getElementById('reward-reveal-1');
            const quiz2 = document.getElementById('quiz-2');

            if (quiz1) quiz1.classList.add('completed');
            if (r1) { r1.classList.remove('hidden'); r1.classList.add('reveal'); }

            setTimeout(() => {
                if (quiz2) { quiz2.classList.remove('hidden'); quiz2.classList.add('reveal'); }
            }, 500);

            setTimeout(() => {
                if (r1r) r1r.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => r1r && createSparkles(r1r), i * 200);
            }
        }, 900);
    } else {
        feedback.textContent = 'Not quite right... Try again! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-1 .quiz-card'));
        selectedAnswers1.clear();
        document.querySelectorAll('#quiz-1 .quiz-option').forEach(btn => btn.classList.remove('selected'));
    }
}

function submitQuiz2() {
    const feedback = document.getElementById('quiz-2-feedback');
    const picker = document.getElementById('date-picker-1');
    const selectedDate = picker ? picker.value : '';
    if (!feedback) return;

    if (!selectedDate) {
        feedback.textContent = 'Please select an answer! 😉';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-2 .quiz-card'));
        return;
    }

    if (selectedDate === 'May 22nd') {
        feedback.textContent = 'Good job clever! 😉🎂 May 22nd — the day my angel Xin was born ✨';
        feedback.className = 'quiz-feedback success';

        setTimeout(() => {
            const quiz2 = document.getElementById('quiz-2');
            const r2 = document.getElementById('reward-section-2');
            const r2r = document.getElementById('reward-reveal-2');
            const quiz3 = document.getElementById('quiz-3');

            if (quiz2) quiz2.classList.add('completed');
            if (r2) { r2.classList.remove('hidden'); r2.classList.add('reveal'); }

            setTimeout(() => {
                if (quiz3) { quiz3.classList.remove('hidden'); quiz3.classList.add('reveal'); }
            }, 500);

            setTimeout(() => {
                if (r2r) r2r.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => r2r && createSparkles(r2r), i * 200);
            }
        }, 900);
    } else {
        feedback.textContent = "Hmm, that's not it... Think harder! 😉";
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-2 .quiz-card'));
    }
}

function submitQuiz3() {
    const feedback = document.getElementById('quiz-3-feedback');
    const picker = document.getElementById('date-picker-2');
    const selectedDate = picker ? picker.value : '';
    if (!feedback) return;

    if (!selectedDate) {
        feedback.textContent = 'Please select an answer! ♾️';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-3 .quiz-card'));
        return;
    }

    if (selectedDate === '♾️%') {
        feedback.textContent = 'Good job gorgeous! ♾️❤️ Infinite love is the only answer for us.';
        feedback.className = 'quiz-feedback success';

        setTimeout(() => {
            const quiz3 = document.getElementById('quiz-3');
            const r3 = document.getElementById('reward-section-3');
            const r3r = document.getElementById('reward-reveal-3');
            const gifts = document.getElementById('our-gifts-section');

            if (quiz3) quiz3.classList.add('completed');
            if (r3) { r3.classList.remove('hidden'); r3.classList.add('reveal'); }

            setTimeout(() => {
                if (gifts) { gifts.classList.remove('hidden'); gifts.classList.add('reveal'); }
            }, 500);

            setTimeout(() => {
                if (r3r) r3r.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => r3r && createSparkles(r3r), i * 200);
            }
        }, 900);
    } else {
        feedback.textContent = 'Not quite... Try again! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-3 .quiz-card'));
    }
}

function shakeElement(element) {
    if (!element) return;
    element.classList.add('shake');
    setTimeout(() => element.classList.remove('shake'), 500);
}

// =========================================
// Cursor Trail Effect
// =========================================
class CursorTrail {
    constructor() {
        document.addEventListener('mousemove', (e) => this.createTrail(e));
    }
    createTrail(e) {
        if (Math.random() > 0.92) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.cssText = `
                position: fixed;
                pointer-events: none;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                font-size: 12px;
                opacity: 0.7;
                z-index: 999;
                animation: trailFade 1.5s ease forwards;
            `;
            trail.textContent = '❄️';
            document.body.appendChild(trail);
            setTimeout(() => trail.remove(), 1500);
        }
    }
}

const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        0% { opacity: 0.7; transform: scale(1) translateY(0); }
        100% { opacity: 0; transform: scale(0.3) translateY(30px); }
    }
`;
document.head.appendChild(trailStyle);

// =========================================
// Keyboard Navigation
// =========================================
function initKeyboardNav() {
    const sections = ['landing', 'preparation', 'thedate', 'after', 'finale', 'christmas-gift'];
    document.addEventListener('keydown', (e) => {
        const currentSection = document.querySelector('.section.active');
        if (!currentSection) return;
        const currentIndex = sections.indexOf(currentSection.id);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            goToSection(sections[Math.min(currentIndex + 1, sections.length - 1)]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            goToSection(sections[Math.max(currentIndex - 1, 0)]);
        }
    });
}

// =========================================
// Secret Quiz - Xin's Birthday (May 22)
// =========================================
function showSecretQuiz() {
    const secretQuiz = document.getElementById('secret-quiz');
    const secretBtn = document.getElementById('secret-gift-btn');
    if (secretQuiz && secretQuiz.classList.contains('hidden')) {
        secretQuiz.classList.remove('hidden');
        secretQuiz.classList.add('reveal');
        if (secretBtn) secretBtn.classList.add('activated');
        setTimeout(() => secretQuiz.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
        if (secretBtn) createSparkles(secretBtn);
    }
}

function submitSecretQuiz() {
    const feedback = document.getElementById('secret-quiz-feedback');
    const datePicker = document.getElementById('secret-date-picker');
    const selectedDate = datePicker ? datePicker.value : '';
    if (!feedback) return;

    if (!selectedDate) {
        feedback.textContent = 'Please select a date! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('.secret-quiz-card'));
        return;
    }

    const selected = new Date(selectedDate);
    const selectedMonth = selected.getMonth() + 1;
    const selectedDay = selected.getDate();

    const isCorrect = selectedMonth === 5 && selectedDay === 22;

    if (isCorrect) {
        feedback.textContent = "Correct! You unlocked Oliver's secret message! 💌🤭";
        feedback.className = 'quiz-feedback success';

        setTimeout(() => {
            const quizContainer = document.getElementById('secret-quiz');
            const rewardSection = document.getElementById('secret-reward');
            const rewardReveal = document.getElementById('secret-reward-reveal');

            if (quizContainer) quizContainer.classList.add('completed');
            if (rewardSection) {
                rewardSection.classList.remove('hidden');
                rewardSection.classList.add('reveal');
            }

            setTimeout(() => {
                if (rewardReveal) rewardReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => rewardReveal && createSparkles(rewardReveal), i * 200);
            }
        }, 800);
    } else {
        feedback.textContent = "That's not her birthday... Try again! 🤭";
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('.secret-quiz-card'));
    }
}

// =========================================
// Reset & Restart
// =========================================
function resetAndRestart() {
    selectedAnswers1.clear();
    document.querySelectorAll('#quiz-1 .quiz-option').forEach(btn => btn.classList.remove('selected'));

    const q1 = document.getElementById('quiz-1');
    const q1f = document.getElementById('quiz-1-feedback');
    if (q1) q1.classList.remove('completed');
    if (q1f) q1f.textContent = '';

    ['reward-section-1', 'reward-section-2', 'reward-section-3', 'our-gifts-section'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.classList.add('hidden'); el.classList.remove('reveal'); }
    });

    ['quiz-2', 'quiz-3'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.classList.add('hidden'); el.classList.remove('reveal', 'completed'); }
    });

    ['quiz-2-feedback', 'quiz-3-feedback', 'secret-quiz-feedback'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
    });

    ['date-picker-1', 'date-picker-2', 'secret-date-picker'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    giftOpened = false;
    const giftBox = document.getElementById('gift-box');
    if (giftBox) { giftBox.style.display = 'block'; giftBox.classList.remove('gift-opening'); }

    const countdownOverlay = document.getElementById('countdown-overlay');
    const confettiContainer = document.getElementById('confetti-container');
    const christmasLetter = document.getElementById('christmas-letter');
    const secretQuiz = document.getElementById('secret-quiz');
    const secretReward = document.getElementById('secret-reward');

    if (countdownOverlay) countdownOverlay.classList.add('hidden');
    if (confettiContainer) { confettiContainer.classList.add('hidden'); confettiContainer.innerHTML = ''; }
    if (christmasLetter) { christmasLetter.classList.add('hidden'); christmasLetter.classList.remove('letter-reveal'); }
    if (secretQuiz) { secretQuiz.classList.add('hidden'); secretQuiz.classList.remove('reveal', 'completed'); }
    if (secretReward) { secretReward.classList.add('hidden'); secretReward.classList.remove('reveal'); }

    document.querySelectorAll('.photo-frame, .polaroid').forEach(frame => {
        frame.classList.remove('revealed');
        const placeholder = frame.querySelector('.photo-placeholder');
        if (placeholder) placeholder.style.display = 'flex';
        const img = frame.querySelector('img');
        if (img) {
            img.classList.add('hidden');
            img.removeAttribute('src');
            img.style.display = '';
        }
    });

    goToSection('landing');
}

// =========================================
// Gift Box Animation
// =========================================
let giftOpened = false;

function openGiftBox() {
    if (giftOpened) return;
    giftOpened = true;

    const giftBox = document.getElementById('gift-box');
    const countdownOverlay = document.getElementById('countdown-overlay');
    const countdownNumber = document.getElementById('countdown-number');
    const confettiContainer = document.getElementById('confetti-container');
    const christmasLetter = document.getElementById('christmas-letter');

    if (giftBox) giftBox.classList.add('gift-opening');

    setTimeout(() => {
        if (giftBox) giftBox.style.display = 'none';
        if (countdownOverlay) countdownOverlay.classList.remove('hidden');

        let count = 3;
        if (countdownNumber) countdownNumber.textContent = count;

        const countdownInterval = setInterval(() => {
            count--;
            if (count > 0) {
                if (countdownNumber) countdownNumber.textContent = count;
            } else {
                clearInterval(countdownInterval);
                if (countdownOverlay) countdownOverlay.classList.add('hidden');

                if (confettiContainer) {
                    confettiContainer.classList.remove('hidden');
                    createConfetti();
                }

                setTimeout(() => {
                    if (christmasLetter) {
                        christmasLetter.classList.remove('hidden');
                        christmasLetter.classList.add('letter-reveal');
                    }
                }, 1200);
            }
        }, 900);
    }, 400);
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const emojis = ['🎄', '🎁', '✨', '⭐', '❄️', '🌟', '❤️', '💕', '🤭', '😉'];

    for (let i = 0; i < 120; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 1.5}s;
            font-size: ${Math.random() * 20 + 15}px;
        `;
        container.appendChild(confetti);
    }

    setTimeout(() => { container.innerHTML = ''; }, 5000);
}

// =========================================
// Initialize Everything
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Force landing active on start
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
        s.style.animation = '';
    });

    const landing = document.getElementById('landing');
    if (landing) {
        landing.style.display = 'flex';
        landing.classList.add('active');
    }

    try { new SnowEffect(); } catch (e) { console.error(e); }
    try { new MusicController(); } catch (e) { console.error(e); }
    try { initPhotoGallery(); } catch (e) { console.error(e); }
    try { initQuiz1(); } catch (e) { console.error(e); }
    try { new CursorTrail(); } catch (e) { console.error(e); }
    try { initKeyboardNav(); } catch (e) { console.error(e); }

    console.log('💕 Oliver & Xin Story 💕');
    console.log('🎄 Merry Christmas 2026! 🎄');
});

// Preload photos
window.addEventListener('load', () => {
    Object.values(mockPhotos).forEach(photo => {
        const img = new Image();
        img.src = photo.src;
    });
});
