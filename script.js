/* =========================================
   Christmas Love Story - Oliver & Xin
   Magical interactions for our special day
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
            // Draw snowflake
            this.ctx.beginPath();
            this.ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
            this.ctx.fill();

            // Update position
            flake.y += flake.speed;
            flake.x += flake.wind + Math.sin(flake.y * 0.01) * 0.5;

            // Reset if off screen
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
// Music Controller
// =========================================
class MusicController {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.btn = document.getElementById('musicToggle');
        if (!this.audio || !this.btn) return;
        this.icon = this.btn.querySelector('.music-icon');
        this.isPlaying = false;
        this.hasInteracted = false;

        // Set audio to play
        this.audio.volume = 0.5;

        this.btn.addEventListener('click', () => this.toggle());

        // Try to auto-play immediately on page load
        this.tryAutoPlay();

        // Keep trying to autoplay
        this.retryInterval = setInterval(() => {
            if (!this.isPlaying) {
                this.tryAutoPlay();
            } else {
                clearInterval(this.retryInterval);
            }
        }, 1000);

        // Fallback: Auto-play on ANY user interaction
        const startMusic = () => this.autoStart();
        document.addEventListener('click', startMusic);
        document.addEventListener('keydown', startMusic);
        document.addEventListener('mousemove', startMusic, { once: true });
        document.addEventListener('touchstart', startMusic, { once: true });
        document.addEventListener('scroll', startMusic, { once: true });
    }

    tryAutoPlay() {
        // Attempt immediate auto-play
        this.audio.volume = 0.5;
        const playPromise = this.audio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.isPlaying = true;
                this.hasInteracted = true;
                this.btn.classList.add('playing');
                if (this.icon) this.icon.textContent = '♫';
                if (this.retryInterval) {
                    clearInterval(this.retryInterval);
                }
            }).catch(() => {
                // Auto-play was prevented, will play on user interaction
                console.log('Auto-play blocked, waiting for user interaction...');
            });
        }
    }

    autoStart() {
        if (!this.isPlaying) {
            this.play();
        }
    }

    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        this.audio.volume = 0.5;
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.btn.classList.add('playing');
            if (this.icon) this.icon.textContent = '♫';
        }).catch(err => {
            console.log('Audio play failed:', err);
        });
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.btn.classList.remove('playing');
        if (this.icon) this.icon.textContent = '🔇';
    }
}

// =========================================
// Section Navigation
// =========================================
function goToSection(sectionId) {
    const currentSection = document.querySelector('.section.active');
    const nextSection = document.getElementById(sectionId);

    if (currentSection && nextSection && currentSection !== nextSection) {
        // Fade out current section
        currentSection.style.animation = 'fadeOut 0.5s ease forwards';

        setTimeout(() => {
            currentSection.classList.remove('active');
            currentSection.style.animation = '';
            currentSection.style.display = 'none';

            // Fade in next section
            nextSection.style.display = 'flex';
            nextSection.classList.add('active');
            nextSection.style.animation = 'fadeIn 0.8s ease forwards';

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500);
    }
}

// Add fadeOut animation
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
        caption: 'The face I fell for 🤭'
    },
    'prep-photo-2': {
        src: 'image_asset/2 jpg.jpg',
        caption: 'The eyes I got lost in 😉'
    },
    'prep-photo-3': {
        src: 'image_asset/3 jpg.jpg',
        caption: 'My soulmate ♾️'
    },

    'workshop-photo-1': {
        src: 'image_asset/4 jpg.jpg',
        caption: 'A path of light in the dark night ✨'
    },
    'workshop-photo-2': {
        src: 'image_asset/5 jpg.jpg',
        caption: 'My heart still runs to you 🤭'
    },
    'workshop-photo-3': {
        src: 'image_asset/6 jpg.jpg',
        caption: 'Instantly connected, forever bound 💫'
    },

    'walking-photo-1': {
        src: 'image_asset/1 jpg.jpg',
        caption: 'You are my favorite star 🌙'
    },
    'walking-photo-2': {
        src: 'image_asset/2 jpg.jpg',
        caption: 'The night I met my forever ❤️'
    },
    'walking-photo-3': {
        src: 'image_asset/3 jpg.jpg',
        caption: 'Us — beyond infinity ♾️'
    },

    'after-photo-1': {
        src: 'image_asset/4 jpg.jpg',
        caption: 'Every moment with you feels like home 💌'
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
        if (img) {
            img.src = photoData.src;

            // Update caption if exists
            const caption = frame.querySelector('.photo-caption, .polaroid-caption');
            if (caption && photoData.caption) {
                caption.textContent = photoData.caption;
            }

            // Add loading state
            img.onload = () => {
                frame.classList.add('revealed');
                // Add sparkle effect
                createSparkles(frame);
            };

            img.onerror = () => {
                // Fallback when images can't load
                frame.classList.add('revealed');
                const placeholder = frame.querySelector('.photo-placeholder');
                if (placeholder) {
                    placeholder.style.display = 'flex';
                    placeholder.innerHTML = `
                        <span class="placeholder-icon">❤️</span>
                        <span class="placeholder-text">Our special moment with Xin</span>
                    `;
                }
            };
        }
    }
}

function createSparkles(element) {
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

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnim {
        0% {
            opacity: 1;
            transform: scale(0) translateY(0);
        }
        50% {
            opacity: 1;
            transform: scale(1.2) translateY(-20px);
        }
        100% {
            opacity: 0;
            transform: scale(0.5) translateY(-50px);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// =========================================
// Video Timeline (Hidden safely since no videos)
// =========================================
let timelapseInitialized = false;

function initTimelapse() {
    const container = document.getElementById('timelapse-container');
    const placeholder = document.getElementById('video-placeholder');
    const video = document.getElementById('timelapse-video');

    if (container) container.style.display = 'none';
    if (!container || !video) return;

    container.addEventListener('click', () => {
        if (!timelapseInitialized) {
            if (placeholder) placeholder.style.display = 'none';
            video.classList.remove('hidden');
            video.play();
            timelapseInitialized = true;
            createSparkles(container);
        } else {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        }
    });
}

// =========================================
// Quiz System - Multiple Quizzes (Oliver & Xin)
// =========================================
let selectedAnswers1 = new Set();
const correctAnswers1 = new Set(['MMV']);

// Quiz 1 Options
const quiz1Options = [
    { answer: 'MM2', icon: '🎮' },
    { answer: 'MMV', icon: '💫' },
    { answer: 'TikTok', icon: '📱' }
];

function shuffleWithConstraint(array) {
    let shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Initialize Quiz 1 with randomized options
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
        button.innerHTML = `<span class="option-icon">${option.icon}</span><span class="option-label">${option.answer}</span>`;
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

    // Clear previous feedback
    const feedback = document.getElementById('quiz-1-feedback');
    if (feedback) {
        feedback.textContent = '';
        feedback.className = 'quiz-feedback';
    }
}

function submitQuiz1() {
    const feedback = document.getElementById('quiz-1-feedback');

    // Check if an answer is selected
    if (selectedAnswers1.size !== 1) {
        feedback.textContent = 'Please select an answer! 🤭';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-1 .quiz-card'));
        return;
    }

    // Check if answer is correct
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

            // Show quiz 2
            setTimeout(() => {
                if (quiz2) {
                    quiz2.classList.remove('hidden');
                    quiz2.classList.add('reveal');
                }
            }, 500);

            // Scroll to reward reveal
            setTimeout(() => {
                if (rewardReveal) {
                    rewardReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);

            // Create celebration sparkles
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

// Quiz 2: Xin the Angel's Birthday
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

            // Show quiz 3
            setTimeout(() => {
                if (quiz3) {
                    quiz3.classList.remove('hidden');
                    quiz3.classList.add('reveal');
                }
            }, 500);

            // Scroll to reward reveal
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
        feedback.textContent = 'Hmm, that\'s not it... Think harder! 😉';
        feedback.className = 'quiz-feedback error';
        shakeElement(document.querySelector('#quiz-2 .quiz-card'));
    }
}

// Quiz 3: How much do we love each other?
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
        feedback.textContent = 'Good job my love! ♾️❤️ Infinite love is the only answer for us.';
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

            // Show gifts section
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

// Add shake animation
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
// Cursor Trail Effect (Subtle snowflakes)
// =========================================
class CursorTrail {
    constructor() {
        this.trails = [];
        this.maxTrails = 5;

        document.addEventListener('mousemove', (e) => this.createTrail(e));
    }

    createTrail(e) {
        if (Math.random() > 0.9) { // Only occasionally create trails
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

// Add trail animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        0% {
            opacity: 0.7;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(0.3) translateY(30px);
        }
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
// Auto-Customize DOM for Oliver & Xin
// =========================================
function customizeSiteForOliverAndXin() {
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
            .replace(/2025/g, '2026');
        node.nodeValue = text;
    }

    // 2. Replace Finale Love Story with Oliver's story & poetic lines
    const finaleLetter = document.querySelector('#finale .love-letter');
    if (finaleLetter) {
        finaleLetter.innerHTML = `
            <p>We met in a random game, on a night full of darkness and silence. It felt like God gave me a path of light the moment I saw you — like my heart wanted to run straight to you.</p>
            <p>That same night, I chose not to sleep. That was the night I met my soulmate. It felt like we instantly connected, like two souls finding each other in the quiet of the universe.</p>
            <p>The face I fell for, the eyes I got lost in, and my soulmate — all in one person. You turned my darkest night into my brightest Christmas.</p>
            <p class="signature">Thinking of you always,<br><span class="heart-sig">♥</span> Oliver</p>
        `;
    }

    // 3. Replace Christmas Letter text
    const letterBody = document.querySelector('#christmas-letter .letter-body');
    if (letterBody) {
        letterBody.innerHTML = `
            <p class="letter-greeting">Dear Xin,</p>
            <p>We met in a random game on a night full of darkness and silence. It felt like God gave me a path of light the moment I saw you, and my heart just wanted to run to you.</p>
            <p>That same night I chose not to sleep — it was the night I met my soulmate. We instantly connected, and every moment since has been a gift.</p>
            <p>The face I fell for, the eyes I got lost in, my soulmate, my angel. I love you to infinity and beyond.</p>
            <p class="letter-closing">
                Merry Christmas 2026! 🎄<br>
                <span class="letter-signature">With all my heart,</span><br>
                <span class="letter-name">Oliver ❤️</span>
            </p>
        `;
    }

    // 4. Update Quiz 1, 2, 3 wording & dropdowns
    const q1 = document.getElementById('quiz-1');
    if (q1) {
        const intro = q1.querySelector('.quiz-intro, p');
        const question = q1.querySelector('.quiz-question p, h4');
        const cards = q1.querySelectorAll('p');
        cards.forEach(p => {
            if (p.textContent.includes('signature icons') || p.textContent.includes('looked after')) {
                p.innerHTML = 'Where did we meet? 🎮✨ <small>(Select the right answer)</small>';
            } else if (p.textContent.includes('Wanna know')) {
                p.textContent = 'Let\'s test how well you remember our beginning, gorgeous 🤭💫';
            }
        });
    }

    const q2 = document.getElementById('quiz-2');
    if (q2) {
        q2.innerHTML = `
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
        `;
    }

    const q3 = document.getElementById('quiz-3');
    if (q3) {
        q3.innerHTML = `
            <div class="quiz-header">
                <span class="quiz-icon">💝</span>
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
        `;
    }

    // 5. Hide missing videos & replace reaction video with Oliver's note
    const reactionVideo = document.getElementById('reaction-video');
    if (reactionVideo && reactionVideo.parentElement) {
        reactionVideo.parentElement.innerHTML = `
            <div style="padding: 24px; text-align: center; color: #fff; background: rgba(255,255,255,0.08); border-radius: 16px; line-height: 1.7;">
                <p style="font-size: 1.15rem; margin-bottom: 10px;">💌 <strong>A secret note from Oliver:</strong></p>
                <p>You are the light God placed in my dark night, the face I fell for, the eyes I got lost in, and my soulmate for infinity ♾️.</p>
                <p style="margin-top: 10px;">Good job gorgeous 🤭✨ — Merry Christmas 2026, Xin! ❤️</p>
            </div>
        `;
    }

    const birthdayVideo = document.getElementById('birthday-video');
    if (birthdayVideo) birthdayVideo.style.display = 'none';

    // Update Secret Quiz wording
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
}

// =========================================
// Initialize Everything
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Customize all text, quizzes, story & captions for Oliver & Xin
    customizeSiteForOliverAndXin();

    // Initialize snow effect
    new SnowEffect();

    // Initialize music controller
    new MusicController();

    // Initialize photo gallery
    initPhotoGallery();

    // Initialize timelapse video (hidden if missing)
    initTimelapse();

    // Initialize birthday video
    initBirthdayVideo();

    // Initialize Quiz 1 with randomized options
    initQuiz1();

    // Initialize cursor trail
    new CursorTrail();

    // Initialize keyboard navigation
    initKeyboardNav();

    // Show landing section
    const landing = document.getElementById('landing');
    if (landing) landing.classList.add('active');

    // Force music to start on page load
    setTimeout(() => {
        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic) {
            bgMusic.volume = 0.5;
            bgMusic.play().catch(() => {});
        }
    }, 100);

    console.log('💕 Oliver & Xin Story 💕', 'font-size: 24px; color: #C41E3A; font-family: serif;');
    console.log('🎄 Merry Christmas 2026! 🎄', 'font-size: 16px; color: #228B22;');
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

    // Xin's birthday: May 22
    const correctMonth = 5; // May
    const correctDay = 22;

    const isCorrect = selectedMonth === correctMonth && selectedDay === correctDay;

    if (isCorrect) {
        feedback.textContent = 'Correct! You unlocked Oliver\'s secret message! 💌🤭';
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
        feedback.textContent = 'That\'s not her birthday... Try again! 🤭';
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
        if (musicWasPlaying) {
            bgMusic.play();
        }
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

    ['reward-section-1', 'reward-section-2', 'reward-section-3'].forEach(id => {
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

    // Reset gift box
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

    // Reset timelapse video
    timelapseInitialized = false;
    const timelapsePlaceholder = document.getElementById('video-placeholder');
    const timelapseVideo = document.getElementById('timelapse-video');
    if (timelapsePlaceholder && timelapseVideo) {
        timelapsePlaceholder.style.display = 'flex';
        timelapseVideo.classList.add('hidden');
        timelapseVideo.pause();
        timelapseVideo.currentTime = 0;
    }

    // Reset birthday video
    const birthdayVideo = document.getElementById('birthday-video');
    if (birthdayVideo) {
        birthdayVideo.pause();
        birthdayVideo.currentTime = 0;
    }

    // Reset all photo frames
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

    // Go to landing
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
        if (musicWasPlaying) {
            bgMusic.play();
        }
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

    // Start countdown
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

                // Show confetti
                if (confettiContainer) {
                    confettiContainer.classList.remove('hidden');
                    createConfetti();
                }

                // Show letter after confetti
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

    // Clean up confetti after animation
    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);
}
