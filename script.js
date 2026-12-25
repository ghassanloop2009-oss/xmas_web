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
// Music Controller (Auto-finds any real .mp3 in repo)
// =========================================
class MusicController {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.btn = document.getElementById('musicToggle');
        if (!this.audio || !this.btn) return;
        this.icon = this.btn.querySelector('.music-icon');
        this.isPlaying = false;
        this.hasInteracted = false;

        this.audio.volume = 0.5;

        this.btn.addEventListener('click', () => {
            this.loadBestAudio().finally(() => this.toggle());
        });

        // Auto-detect real MP3 file from repo and preload it
        this.loadBestAudio().then(() => this.tryAutoPlay());

        this.retryInterval = setInterval(() => {
            if (!this.isPlaying) {
                this.tryAutoPlay();
            } else {
                clearInterval(this.retryInterval);
            }
        }, 1500);

        const startMusic = () => {
            this.loadBestAudio().finally(() => this.autoStart());
        };
        document.addEventListener('click', startMusic, { once: true });
        document.addEventListener('keydown', startMusic, { once: true });
        document.addEventListener('touchstart', startMusic, { once: true });
    }

    async loadBestAudio() {
        try {
            const res = await fetch('https://api.github.com/repos/ghassanloop2009-oss/xmas_web/contents/');
            if (res.ok) {
                const files = await res.json();
                // Find an actual MP3 file larger than 50KB (ignores 1-byte dummy files)
                const mp3 = files.find(f =>
                    f.type === 'file' &&
                    f.name.toLowerCase().endsWith('.mp3') &&
                    f.size > 50000
                );
                if (mp3) {
                    const url = mp3.download_url || ('./' + encodeURIComponent(mp3.name));
                    if (this.audio.src !== url) {
                        this.audio.src = url;
                        this.audio.load();
                    }
                }
            }
        } catch (e) {
            console.log('Using default audio path:', e);
        }
    }

    tryAutoPlay() {
        this.audio.volume = 0.5;
        const playPromise = this.audio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.hasInteracted = true;
                this.btn.classList.add('playing');
                if (this.icon) this.icon.textContent = '♫';
                if (this.retryInterval) clearInterval(this.retryInterval);
            }).catch(() => {});
        }
    }

    autoStart() {
        if (!this.isPlaying) this.play();
    }

    toggle() {
        if (this.isPlaying) this.pause();
        else this.play();
    }

    play() {
        this.audio.volume = 0.5;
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
    nextSection.style.animation = 'fadeIn 0.6s ease forwards';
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

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);

// =========================================
// Photo Gallery - Data & Reveal
// =========================================
const mockPhotos = {
    'prep-photo-1': {
        src: 'image_asset/1 jpg.jpg',
        caption: 'The face I fell for on MMV 🤭'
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

    'walking-photo-1': {
        src: 'image_asset/1 jpg.jpg',
        caption: 'Staying on call for 24h and more 📞♾️'
    },
    'walking-photo-2': {
        src: 'image_asset/2 jpg.jpg',
        caption: 'Always telling each other "I love you" ❤️'
    },
    'walking-photo-3': {
        src: 'image_asset/3 jpg.jpg',
        caption: 'My soulmate — beyond infinity ♾️'
    },

    'after-photo-1': {
        src: 'image_asset/4 jpg.jpg',
        caption: 'Staying on call for 24h and more 📞♾️'
    },
    'after-photo-2': {
        src: 'image_asset/5 jpg.jpg',
        caption: 'Always telling each other "I love you" ❤️'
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

    if (photoData) {
        const img = frame.querySelector('img');
        const placeholder = frame.querySelector('.photo-placeholder');

        if (img) {
            img.src = photoData.src;
            img.classList.remove('hidden');
            img.style.display = 'block';

            const caption = frame.querySelector('.photo-caption, .polaroid-caption');
            if (caption && photoData.caption) {
                caption.textContent = photoData.caption;
            }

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
}

function createSparkles(element) {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const sparkleCount = 10;

    for (let i = 0; i < sparkleCount; i++) {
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
// Video Timeline (Hidden safely)
// =========================================
let timelapseInitialized = false;

function initTimelapse() {
    const container = document.getElementById('timelapse-container');
    if (container) container.style.display = 'none';
}

// =========================================
// Quiz System - Oliver & Xin
// =========================================
let selectedAnswers1 = new Set();
const correctAnswers1 = new Set(['MMV']);

const quiz1Options = [
    { answer: 'MM2', icon: '🎮', label: 'MM2' },
    { answer: 'MMV', icon: '💫', label: 'MMV' },
    { answer: 'TikTok', icon: '📱', label: 'TikTok' }
];

function shuffleWithConstraint(array) {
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
    const shuffledOptions = shuffleWithConstraint(quiz1Options);

    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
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
        document.querySelectorAll('#quiz-1 .quiz-option').forEach(btn => {
            btn.classList.remove('selected');
        });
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
            const quizContainer = document.getElementById('quiz-1');
            const rewardSection = document.getElementById('reward-section-1');
            const rewardReveal = document.getElementById('reward-reveal-1');
            const quiz2 = document.getElementById('quiz-2');

            if (quizContainer) quizContainer.classList.add('completed');
            if (rewardSection) {
                rewardSection.classList.remove('hidden');
                rewardSection.classList.add('reveal');
            }

            setTimeout(() => {
                if (quiz2) {
                    quiz2.classList.remove('hidden');
                    quiz2.classList.add('reveal');
                }
            }, 500);

            setTimeout(() => {
                if (rewardReveal) {
                    rewardReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => rewardReveal && createSparkles(rewardReveal), i * 200);
            }
        }, 1000);
    } else {
        feedback.textContent = 'Not quite right... Try again! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-1 .quiz-card'));

        selectedAnswers1.clear();
        document.querySelectorAll('#quiz-1 .quiz-option').forEach(btn => {
            btn.classList.remove('selected');
        });
    }
}

function submitQuiz2() {
    const feedback = document.getElementById('quiz-2-feedback');
    const picker = document.getElementById('date-picker-1');
    const selectedDate = picker ? picker.value : '';

    if (!selectedDate) {
        feedback.textContent = 'Please select an answer! 😉';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-2 .quiz-card'));
        return;
    }

    const isCorrect = selectedDate === 'May 22nd';

    if (isCorrect) {
        feedback.textContent = 'Good job clever! 😉🎂 May 22nd — the day my angel Xin was born ✨';
        feedback.className = 'quiz-feedback success';

        setTimeout(() => {
            const quizContainer = document.getElementById('quiz-2');
            const rewardSection = document.getElementById('reward-section-2');
            const rewardReveal = document.getElementById('reward-reveal-2');
            const quiz3 = document.getElementById('quiz-3');

            if (quizContainer) quizContainer.classList.add('completed');
            if (rewardSection) {
                rewardSection.classList.remove('hidden');
                rewardSection.classList.add('reveal');
            }

            setTimeout(() => {
                if (quiz3) {
                    quiz3.classList.remove('hidden');
                    quiz3.classList.add('reveal');
                }
            }, 500);

            setTimeout(() => {
                if (rewardReveal) {
                    rewardReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => rewardReveal && createSparkles(rewardReveal), i * 200);
            }
        }, 1000);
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

    if (!selectedDate) {
        feedback.textContent = 'Please select an answer! ♾️';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-3 .quiz-card'));
        return;
    }

    const isCorrect = selectedDate === '♾️%';

    if (isCorrect) {
        feedback.textContent = 'Good job gorgeous! ♾️❤️ Infinite love is the only answer for us.';
        feedback.className = 'quiz-feedback success';

        setTimeout(() => {
            const quizContainer = document.getElementById('quiz-3');
            const rewardSection = document.getElementById('reward-section-3');
            const rewardReveal = document.getElementById('reward-reveal-3');
            const giftsSection = document.getElementById('our-gifts-section');

            if (quizContainer) quizContainer.classList.add('completed');
            if (rewardSection) {
                rewardSection.classList.remove('hidden');
                rewardSection.classList.add('reveal');
            }

            setTimeout(() => {
                if (giftsSection) {
                    giftsSection.classList.remove('hidden');
                    giftsSection.classList.add('reveal');
                }
            }, 500);

            setTimeout(() => {
                if (rewardReveal) {
                    rewardReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => rewardReveal && createSparkles(rewardReveal), i * 200);
            }
        }, 1000);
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

const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    .shake {
        animation: shake 0.5s ease;
    }
`;
document.head.appendChild(shakeStyle);

// =========================================
// Cursor Trail Effect
// =========================================
class CursorTrail {
    constructor() {
        this.trails = [];
        this.maxTrails = 5;
        document.addEventListener('mousemove', (e) => this.createTrail(e));
    }

    createTrail(e) {
        if (Math.random() > 0.9) {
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
            const nextIndex = Math.min(currentIndex + 1, sections.length - 1);
            goToSection(sections[nextIndex]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = Math.max(currentIndex - 1, 0);
            goToSection(sections[prevIndex]);
        }
    });
}

// =========================================
// Helper to build clean photo frame
// =========================================
function photoFrameHTML(id, icon, placeholderText, caption) {
    return `
        <div class="photo-frame" id="${id}">
            <div class="photo-placeholder">
                <span class="placeholder-icon">${icon}</span>
                <span class="placeholder-text">${placeholderText}</span>
            </div>
            <img class="hidden" alt="${caption}">
            <div class="photo-caption">${caption}</div>
        </div>
    `;
}

// =========================================
// Customize DOM for Oliver & Xin
// =========================================
function customizeSiteForOliverAndXin() {
    const customStyle = document.createElement('style');
    customStyle.textContent = `
        #quiz-1-options {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 14px;
            margin-bottom: 18px;
        }
        #quiz-1 .quiz-option {
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 16px 14px;
            min-width: 90px;
            width: auto;
            height: auto;
            background: rgba(255, 255, 255, 0.12);
            border: 1.5px solid rgba(212, 175, 55, 0.6);
            border-radius: 14px;
            color: #fff;
            cursor: pointer;
        }
        #quiz-1 .quiz-option.selected {
            background: rgba(212, 175, 55, 0.35);
            border-color: #ffd700;
            box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
        }
        #quiz-1 .quiz-option .option-icon {
            font-size: 1.8rem;
        }
        #quiz-1 .quiz-option .option-label {
            font-size: 0.95rem;
            font-weight: 600;
            color: #fff;
            letter-spacing: 0.5px;
        }
        select.date-picker {
            width: 100%;
            padding: 14px 16px;
            background: rgba(40, 20, 25, 0.9);
            color: #fff;
            border: 1.5px solid #d4af37;
            border-radius: 12px;
            font-size: 1rem;
            text-align: center;
            cursor: pointer;
        }
        select.date-picker option {
            background: #2a1218;
            color: #fff;
        }
        .quiz-section {
            margin: 28px auto;
            max-width: 600px;
        }
        .reward-section {
            margin: 22px auto;
            max-width: 600px;
            text-align: center;
        }
        .hidden {
            display: none !important;
        }
    `;
    document.head.appendChild(customStyle);

    // 1. Replace old names & year across all text nodes
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
        let text = node.nodeValue;
        if (!text) continue;
        text = text
            .replace(/Cát Tiên/g, 'Xin')
            .replace(/CÔNG NGUYÊN|Công Nguyên/g, 'Oliver')
            .replace(/Nguyễn/g, 'Oliver')
            .replace(/2025/g, '2026')
            .replace(/November 9, 2001/g, 'May 22, 2010');
        node.nodeValue = text;
    }

    // 2. SECTION 1 (#preparation)
    const prep = document.getElementById('preparation');
    if (prep) {
        prep.innerHTML = `
            <div class="section-content">
                <h2 class="section-title">How We Met on MMV ✨</h2>
                <p class="section-subtitle">The moment my heart ran straight to you...</p>

                <div class="love-letter">
                    <p>We met on MMV, and the instant I saw you, I fell for you. It was like God gave me a path of light in the middle of a dark, silent night — like my heart wanted to run straight to you.</p>
                    <p>I spent the whole week trying to get your attention, and the best part? You actually liked it 🤭. So I finally confessed to you — and you immediately said yes 😉❤️.</p>
                    <p class="signature">The face I fell for 🤭<br><span class="heart-sig">♥</span> Oliver</p>
                </div>

                <div class="photo-gallery">
                    ${photoFrameHTML('prep-photo-1', '✨', 'Tap to reveal our beginning', 'The face I fell for on MMV 🤭')}
                    ${photoFrameHTML('prep-photo-2', '😉', 'Tap to reveal', 'The eyes I got lost in 😉')}
                    ${photoFrameHTML('prep-photo-3', '💫', 'Tap to reveal', 'The week I tried so hard to get your attention ✨')}
                </div>

                <div class="center-button">
                    <button class="nav-btn glow-btn" onclick="goToSection('thedate')">Continue Our Story 💫</button>
                </div>
            </div>
        `;
    }

    // 3. SECTION 2 (#thedate)
    const thedate = document.getElementById('thedate');
    if (thedate) {
        thedate.innerHTML = `
            <div class="section-content">
                <h2 class="section-title">8 Hours of MMV & Falling Asleep on Call 🌙</h2>
                <p class="section-subtitle">Our dates were endless fun together...</p>

                <div class="love-letter">
                    <p>We had so many dates always playing MMV together — sometimes playing for up to 8 hours straight and still never getting tired of each other 🎮💫.</p>
                    <p>After our dates, we kept flirting and calling each other the cutest names 🤭😉. And every night, we'd talk until both of us fell asleep on call, not wanting to hang up even for a second.</p>
                    <p class="signature">My heart stays on call with yours,<br><span class="heart-sig">♥</span> Oliver</p>
                </div>

                <div class="photo-gallery">
                    ${photoFrameHTML('workshop-photo-1', '🎮', 'Tap to reveal', '8 hours of playing MMV together 🎮💫')}
                    ${photoFrameHTML('workshop-photo-2', '🤭', 'Tap to reveal', 'Flirting and cute names all night 🤭')}
                    ${photoFrameHTML('workshop-photo-3', '🌙', 'Tap to reveal', 'Both of us falling asleep on call 🌙❤️')}
                </div>

                <div class="center-button">
                    <button class="nav-btn glow-btn" onclick="goToSection('after')">Next Chapter ❤️</button>
                </div>
            </div>
        `;
    }

    // 4. SECTION 3 (#after) — Story + Photos + ALL 3 QUIZZES + Gifts
    const after = document.getElementById('after');
    if (after) {
        after.innerHTML = `
            <div class="section-content">
                <h2 class="section-title">24h Calls & My Soulmate ♾️</h2>
                <p class="section-subtitle">Always telling each other how much we love each other...</p>

                <div class="love-letter">
                    <p>From 8-hour MMV dates to staying on call for 24 hours and even more — we never run out of things to say or ways to show love.</p>
                    <p>We always tell each other how much we love each other. The face I fell for, the eyes I got lost in, my soulmate — all in one person: you, Xin ♾️❤️.</p>
                    <p class="signature">Forever yours,<br><span class="heart-sig">♥</span> Oliver</p>
                </div>

                <div class="photo-gallery">
                    ${photoFrameHTML('after-photo-1', '📞', 'Tap to reveal', 'Staying on call for 24h and more 📞♾️')}
                    ${photoFrameHTML('after-photo-2', '❤️', 'Tap to reveal', 'Always telling each other "I love you" ❤️')}
                    ${photoFrameHTML('after-photo-3', '♾️', 'Tap to reveal', 'My soulmate — beyond infinity ♾️')}
                </div>

                <!-- QUIZ 1 -->
                <div class="quiz-section" id="quiz-1">
                    <div class="quiz-card">
                        <div class="quiz-header">
                            <span class="quiz-icon">🤭</span>
                            <h3>Quiz #1</h3>
                        </div>
                        <p class="quiz-intro">Let's test how well you remember our beginning, gorgeous ✨</p>
                        <div class="quiz-question">
                            <p>Where did we meet?</p>
                            <p class="quiz-subtext"><small>(Select ONE correct answer)</small></p>
                        </div>
                        <div class="quiz-options" id="quiz-1-options"></div>
                        <button class="submit-quiz-btn" onclick="submitQuiz1()">Submit Answer</button>
                        <div class="quiz-feedback" id="quiz-1-feedback"></div>
                    </div>
                </div>

                <!-- REWARD 1 -->
                <div class="reward-section hidden" id="reward-section-1">
                    <div class="reward-reveal" id="reward-reveal-1">
                        <h4>Correct! Good job gorgeous 🤭✨</h4>
                        <p>MMV was where our forever started 💫</p>
                    </div>
                </div>

                <!-- QUIZ 2 -->
                <div class="quiz-section hidden" id="quiz-2">
                    <div class="quiz-card">
                        <div class="quiz-header">
                            <span class="quiz-icon">🎂</span>
                            <h3>Quiz #2</h3>
                        </div>
                        <p class="quiz-intro">Want to know how Oliver feels about his angel? 😉❤️</p>
                        <div class="quiz-question">
                            <p>When is Xin the angel's birthday?</p>
                        </div>
                        <div class="date-picker-container">
                            <select id="date-picker-1" class="date-picker">
                                <option value="">Choose the special day...</option>
                                <option value="May 22nd">May 22nd</option>
                                <option value="December 5th">December 5th</option>
                                <option value="May 23rd">May 23rd</option>
                            </select>
                        </div>
                        <button class="submit-quiz-btn" onclick="submitQuiz2()">Submit Answer</button>
                        <div class="quiz-feedback" id="quiz-2-feedback"></div>
                    </div>
                </div>

                <!-- REWARD 2 -->
                <div class="reward-section hidden" id="reward-section-2">
                    <div class="reward-reveal" id="reward-reveal-2">
                        <h4>Correct! Good job clever 😉🎂</h4>
                        <p>May 22nd — the day my angel Xin was born ✨</p>
                    </div>
                </div>

                <!-- QUIZ 3 -->
                <div class="quiz-section hidden" id="quiz-3">
                    <div class="quiz-card">
                        <div class="quiz-header">
                            <span class="quiz-icon">♾️</span>
                            <h3>Quiz #3</h3>
                        </div>
                        <p class="quiz-intro">One last question before our Christmas surprise... 🎄♾️</p>
                        <div class="quiz-question">
                            <p>How much do we love each other?</p>
                        </div>
                        <div class="date-picker-container">
                            <select id="date-picker-2" class="date-picker">
                                <option value="">Choose your answer...</option>
                                <option value="10%">10%</option>
                                <option value="100%">100%</option>
                                <option value="♾️%">♾️%</option>
                            </select>
                        </div>
                        <button class="submit-quiz-btn" onclick="submitQuiz3()">Submit Answer</button>
                        <div class="quiz-feedback" id="quiz-3-feedback"></div>
                    </div>
                </div>

                <!-- REWARD 3 -->
                <div class="reward-section hidden" id="reward-section-3">
                    <div class="reward-reveal" id="reward-reveal-3">
                        <h4>Correct! Good job gorgeous ♾️❤️</h4>
                        <p>Infinite love is the only answer for us.</p>
                    </div>
                </div>

                <!-- OUR GIFTS SECTION (Unlocked after Quiz 3) -->
                <div class="photo-gallery hidden" id="our-gifts-section">
                    <div class="photo-frame gift-card" id="gift-14">
                        <div class="photo-placeholder">
                            <span class="placeholder-icon">❤️</span>
                            <span class="placeholder-text">Tap to reveal</span>
                        </div>
                        <img class="hidden" alt="With all my heart, Oliver">
                        <div class="photo-caption">With all my heart, Oliver ❤️</div>
                    </div>
                    <div class="photo-frame gift-card" id="gift-15">
                        <div class="photo-placeholder">
                            <span class="placeholder-icon">🎄</span>
                            <span class="placeholder-text">Tap to reveal</span>
                        </div>
                        <img class="hidden" alt="Merry Christmas 2026, Xin">
                        <div class="photo-caption">Merry Christmas 2026, Xin 🎄</div>
                    </div>
                </div>

                <div class="center-button">
                    <button class="nav-btn glow-btn" onclick="goToSection('finale')">To My Love Letter 💌</button>
                </div>
            </div>
        `;
    }

    // 5. Finale Love Story
    const finaleLetter = document.querySelector('#finale .love-letter');
    if (finaleLetter) {
        finaleLetter.innerHTML = `
            <p>We met on MMV, and I instantly fell for you. I spent the whole week trying to get your attention — and when you actually liked it, I confessed, and you immediately said yes.</p>
            <p>We had so many dates playing MMV together for up to 8 hours straight, flirting and calling each other cute names, then falling asleep on call every night. We stayed on calls for 24 hours and more, always telling each other how much we love each other.</p>
            <p>The face I fell for, the eyes I got lost in, and my soulmate — all in one person. You turned my darkest night into my brightest light.</p>
            <p class="signature">Thinking of you always,<br><span class="heart-sig">♥</span> Oliver</p>
        `;
    }

    // 6. Christmas Letter
    const letterBody = document.querySelector('#christmas-letter .letter-body');
    if (letterBody) {
        letterBody.innerHTML = `
            <p class="letter-greeting">Dear Xin,</p>
            <p>We met on MMV, and the moment I saw you it felt like a path of light in the dark. I chased your attention all week, confessed, and you said yes — the best yes of my life.</p>
            <p>Since then we've played MMV together for 8 hours, flirted with cute names, fallen asleep on call, and stayed on call for 24 hours and more. Every day I get to tell you how much I love you.</p>
            <p>The face I fell for, the eyes I got lost in, my soulmate, my angel. I love you to infinity and beyond.</p>
            <p class="letter-closing">
                Merry Christmas 2026! 🎄<br>
                <span class="letter-signature">With all my heart,</span><br>
                <span class="letter-name">Oliver ❤️</span>
            </p>
        `;
    }

    // 7. Secret Birthday Quiz
    const secretQuiz = document.getElementById('secret-quiz');
    if (secretQuiz) {
        secretQuiz.innerHTML = `
            <div class="secret-quiz-card">
                <div class="secret-quiz-header">
                    <span class="secret-icon">🎁</span>
                    <h4>Secret Surprise!</h4>
                </div>
                <div class="secret-quiz-question">
                    <p class="secret-intro">Psst... wanna unlock Oliver's secret message? 🤭✨</p>
                    <p>Enter <strong>Xin's birthday</strong> to unlock!</p>
                </div>
                <div class="date-picker-container">
                    <input type="date" id="secret-date-picker" class="date-picker">
                </div>
                <button class="submit-quiz-btn" onclick="submitSecretQuiz()">
                    Unlock! 🔓
                </button>
                <div class="quiz-feedback" id="secret-quiz-feedback"></div>
            </div>
        `;
    }

    // 8. Replace missing reaction video with Oliver's secret note
    const reactionVideo = document.getElementById('reaction-video');
    if (reactionVideo && reactionVideo.parentElement) {
        reactionVideo.parentElement.innerHTML = `
            <div style="padding: 24px; text-align: center; color: #fff; background: rgba(255,255,255,0.08); border-radius: 16px; line-height: 1.7;">
                <p style="font-size: 1.15rem; margin-bottom: 10px;">💌 <strong>A secret note from Oliver:</strong></p>
                <p>From a random MMV match to 8-hour dates, cute names, sleeping on call, and 24h+ calls — you are the face I fell for, the eyes I got lost in, and my soulmate for infinity ♾️.</p>
                <p style="margin-top: 10px;">Good job gorgeous 🤭✨ — Merry Christmas 2026, Xin! ❤️</p>
            </div>
        `;
    }

    const birthdayVideo = document.getElementById('birthday-video');
    if (birthdayVideo) birthdayVideo.style.display = 'none';
}

// =========================================
// Initialize Everything
// =========================================
document.addEventListener('DOMContentLoaded', () => {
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

    try { customizeSiteForOliverAndXin(); } catch (e) { console.error(e); }
    try { new SnowEffect(); } catch (e) { console.error(e); }
    try { new MusicController(); } catch (e) { console.error(e); }
    try { initPhotoGallery(); } catch (e) { console.error(e); }
    try { initTimelapse(); } catch (e) { console.error(e); }
    try { initBirthdayVideo(); } catch (e) { console.error(e); }
    try { initQuiz1(); } catch (e) { console.error(e); }
    try { new CursorTrail(); } catch (e) { console.error(e); }
    try { initKeyboardNav(); } catch (e) { console.error(e); }

    setTimeout(() => {
        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic) {
            bgMusic.volume = 0.5;
            bgMusic.play().catch(() => {});
        }
    }, 100);

    console.log('💕 Oliver & Xin Story 💕');
    console.log('🎄 Merry Christmas 2026! 🎄');
});

// =========================================
// Preload Images
// =========================================
function preloadImages() {
    Object.values(mockPhotos).forEach(photo => {
        const img = new Image();
        img.src = photo.src;
    });
}

window.addEventListener('load', preloadImages);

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

        setTimeout(() => {
            secretQuiz.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);

        if (secretBtn) createSparkles(secretBtn);
    }
}

function submitSecretQuiz() {
    const feedback = document.getElementById('secret-quiz-feedback');
    const datePicker = document.getElementById('secret-date-picker');
    const selectedDate = datePicker ? datePicker.value : '';

    if (!selectedDate) {
        feedback.textContent = 'Please select a date! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('.secret-quiz-card'));
        return;
    }

    const selected = new Date(selectedDate);
    const selectedMonth = selected.getMonth() + 1;
    const selectedDay = selected.getDate();

    const correctMonth = 5;
    const correctDay = 22;

    const isCorrect = selectedMonth === correctMonth && selectedDay === correctDay;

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
                if (rewardReveal) {
                    rewardReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);

            for (let i = 0; i < 3; i++) {
                setTimeout(() => rewardReveal && createSparkles(rewardReveal), i * 200);
            }
        }, 1000);
    } else {
        feedback.textContent = "That's not her birthday... Try again! 🤭";
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('.secret-quiz-card'));
    }
}

// Reaction Video - Pause/Resume Music
function initReactionVideo() {
    const video = document.getElementById('reaction-video');
    const bgMusic = document.getElementById('bgMusic');
    if (!video || !bgMusic) return;

    let musicWasPlaying = false;

    video.addEventListener('play', () => {
        if (!bgMusic.paused) {
            musicWasPlaying = true;
            bgMusic.pause();
        }
    });

    video.addEventListener('pause', () => {
        if (musicWasPlaying) bgMusic.play();
    });

    video.addEventListener('ended', () => {
        if (musicWasPlaying) {
            bgMusic.play();
            musicWasPlaying = false;
        }
    });
}

// =========================================
// Reset and Restart
// =========================================
function resetAndRestart() {
    selectedAnswers1.clear();
    document.querySelectorAll('#quiz-1 .quiz-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    const q1 = document.getElementById('quiz-1');
    const q1f = document.getElementById('quiz-1-feedback');
    if (q1) q1.classList.remove('completed');
    if (q1f) q1f.textContent = '';

    ['reward-section-1', 'reward-section-2', 'reward-section-3', 'our-gifts-section'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add('hidden');
            el.classList.remove('reveal');
        }
    });

    ['quiz-2', 'quiz-3'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add('hidden');
            el.classList.remove('reveal', 'completed');
        }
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
    if (giftBox) {
        giftBox.style.display = 'block';
        giftBox.classList.remove('gift-opening');
    }
    const countdownOverlay = document.getElementById('countdown-overlay');
    const confettiContainer = document.getElementById('confetti-container');
    const christmasLetter = document.getElementById('christmas-letter');
    if (countdownOverlay) countdownOverlay.classList.add('hidden');
    if (confettiContainer) {
        confettiContainer.classList.add('hidden');
        confettiContainer.innerHTML = '';
    }
    if (christmasLetter) {
        christmasLetter.classList.add('hidden');
        christmasLetter.classList.remove('letter-reveal');
    }

    timelapseInitialized = false;
    const timelapsePlaceholder = document.getElementById('video-placeholder');
    const timelapseVideo = document.getElementById('timelapse-video');
    if (timelapsePlaceholder && timelapseVideo) {
        timelapsePlaceholder.style.display = 'flex';
        timelapseVideo.classList.add('hidden');
        timelapseVideo.pause();
        timelapseVideo.currentTime = 0;
    }

    const birthdayVideo = document.getElementById('birthday-video');
    if (birthdayVideo) {
        birthdayVideo.pause();
        birthdayVideo.currentTime = 0;
    }

    document.querySelectorAll('.photo-frame, .polaroid').forEach(frame => {
        frame.classList.remove('revealed');
        const placeholder = frame.querySelector('.photo-placeholder');
        if (placeholder) placeholder.style.display = 'flex';
        const img = frame.querySelector('img');
        if (img) {
            img.classList.add('hidden');
            img.src = '';
            img.style.display = '';
        }
    });

    goToSection('landing');
}

// =========================================
// Birthday Video - Pause/Resume Music
// =========================================
function initBirthdayVideo() {
    const video = document.getElementById('birthday-video');
    const bgMusic = document.getElementById('bgMusic');
    if (!video || !bgMusic) return;

    let musicWasPlaying = false;

    video.addEventListener('play', () => {
        if (!bgMusic.paused) {
            musicWasPlaying = true;
            bgMusic.pause();
        }
    });

    video.addEventListener('pause', () => {
        if (musicWasPlaying) bgMusic.play();
    });

    video.addEventListener('ended', () => {
        if (musicWasPlaying) {
            bgMusic.play();
            musicWasPlaying = false;
        }
    });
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
                if (countdownNumber) {
                    countdownNumber.textContent = count;
                    countdownNumber.classList.add('countdown-pulse');
                    setTimeout(() => countdownNumber.classList.remove('countdown-pulse'), 300);
                }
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
                }, 1500);
            }
        }, 1000);
    }, 500);
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const confettiCount = 150;
    const emojis = ['🎄', '🎁', '✨', '⭐', '❄️', '🌟', '❤️', '💕', '🤭', '😉'];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
            font-size: ${Math.random() * 20 + 15}px;
        `;
        container.appendChild(confetti);
    }

    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);
}
