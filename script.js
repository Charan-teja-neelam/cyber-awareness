// ===== Quiz System =====
const quizData = [
    {
        question: "What is the most common way phishing attacks are carried out?",
        options: ["Phone calls only", "Fraudulent emails and messages", "In-person meetings", "Social media posts"],
        correct: 1
    },
    {
        question: "What should you NEVER do when receiving an OTP?",
        options: ["Use it immediately", "Share it with anyone", "Keep it private", "Wait 5 minutes before using it"],
        correct: 1
    },
    {
        question: "Which password is the strongest?",
        options: ["password123", "MyP@ssw0rd!", "admin", "1234"],
        correct: 1
    },
    {
        question: "What does HTTPS in a URL indicate?",
        options: ["No encryption", "Secure encrypted connection", "Fast website", "Government website"],
        correct: 1
    },
    {
        question: "What is a UPI scam commonly disguised as?",
        options: ["Bank security update", "Fake job offer", "Legitimate merchant payment", "All of the above"],
        correct: 3
    },
    {
        question: "Where should you report cyber fraud in India?",
        options: ["cyber.nic.in", "Social media", "Your friends", "Online forum"],
        correct: 0
    },
    {
        question: "What should you do if you receive a suspicious email from your bank?",
        options: ["Click the link to verify", "Contact bank directly through their website", "Reply with your credentials", "Ignore it"],
        correct: 1
    },
    {
        question: "Which of these is a red flag for a fake job scam?",
        options: ["Request for upfront payment", "Professional communication", "Clear job description", "Official company website"],
        correct: 0
    },
    {
        question: "How often should you change your passwords?",
        options: ["Never", "Once a year", "Every 3-6 months or when compromised", "Every month"],
        correct: 2
    },
    {
        question: "What is the purpose of two-factor authentication?",
        options: ["To slow down login", "To add extra security layer", "To confuse hackers", "To store passwords"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let quizStarted = false;
let selectedAnswers = [];

function initializeQuiz() {
    const quizContent = document.getElementById('quizContent');
    const startBtn = document.getElementById('startQuizBtn');

    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }
}

function startQuiz() {
    quizStarted = true;
    currentQuestion = 0;
    score = 0;
    selectedAnswers = [];
    showQuestion();
}

function showQuestion() {
    const quizContent = document.getElementById('quizContent');
    const question = quizData[currentQuestion];

    const questionHTML = `
        <div class="quiz-question">
            <div class="quiz-progress">
                Question ${currentQuestion + 1} of ${quizData.length}
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${((currentQuestion + 1) / quizData.length) * 100}%"></div>
                </div>
            </div>
            <h3 class="quiz-question-text">${question.question}</h3>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <div class="quiz-option" data-index="${index}">
                        ${option}
                    </div>
                `).join('')}
            </div>
            <button class="cta-button" id="nextBtn" style="display: none;">Next Question</button>
        </div>
    `;

    quizContent.innerHTML = questionHTML;

    const options = quizContent.querySelectorAll('.quiz-option');
    const nextBtn = document.getElementById('nextBtn');

    options.forEach(option => {
        option.addEventListener('click', () => selectAnswer(option, nextBtn));
    });
}

function selectAnswer(option, nextBtn) {
    const options = option.parentElement.querySelectorAll('.quiz-option');
    const selectedIndex = parseInt(option.dataset.index);
    const correctIndex = quizData[currentQuestion].correct;

    options.forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');

    // Show answer feedback
    options.forEach((opt, index) => {
        if (index === correctIndex) {
            opt.classList.add('correct');
        }
        if (index === selectedIndex && index !== correctIndex) {
            opt.classList.add('incorrect');
        }
        opt.style.pointerEvents = 'none';
    });

    // Check if answer is correct
    if (selectedIndex === correctIndex) {
        score++;
    }

    selectedAnswers[currentQuestion] = selectedIndex;
    nextBtn.style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const quizContent = document.getElementById('quizContent');
    const percentage = (score / quizData.length) * 100;

    let resultMessage = '';
    let resultColor = '';

    if (percentage === 100) {
        resultMessage = 'Perfect Score! You are a Cybersecurity Expert!';
        resultColor = '#10b981';
    } else if (percentage >= 80) {
        resultMessage = 'Excellent! You have strong cybersecurity knowledge!';
        resultColor = '#10b981';
    } else if (percentage >= 60) {
        resultMessage = 'Good! You understand cyber threats. Keep learning!';
        resultColor = '#f59e0b';
    } else if (percentage >= 40) {
        resultMessage = 'Fair. Review the concepts and try again!';
        resultColor = '#f59e0b';
    } else {
        resultMessage = 'Keep learning about cybersecurity!';
        resultColor = '#ef4444';
    }

    const resultsHTML = `
        <div class="quiz-result">
            <div class="quiz-result-score">${score}/${quizData.length}</div>
            <div style="color: ${resultColor}; font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem;">${(percentage).toFixed(1)}%</div>
            <p class="quiz-result-message">${resultMessage}</p>
            <div style="text-align: left; margin-bottom: 2rem; color: var(--text-secondary);">
                <h4 style="color: var(--accent-blue-bright); margin-bottom: 1rem;">Answer Review:</h4>
                ${quizData.map((q, index) => `
                    <div style="padding: 0.8rem; margin-bottom: 0.5rem; border-left: 3px solid ${selectedAnswers[index] === q.correct ? '#10b981' : '#ef4444'};">
                        <strong style="color: var(--text-primary);">Q${index + 1}: ${selectedAnswers[index] === q.correct ? '✓ Correct' : '✗ Incorrect'}</strong>
                        <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem;">Your answer: ${q.options[selectedAnswers[index]]}</p>
                        ${selectedAnswers[index] !== q.correct ? `<p style="margin: 0.2rem 0 0 0; font-size: 0.9rem; color: #10b981;">Correct answer: ${q.options[q.correct]}</p>` : ''}
                    </div>
                `).join('')}
            </div>
            <button class="cta-button" id="retakeBtn">Retake Quiz</button>
        </div>
    `;

    quizContent.innerHTML = resultsHTML;

    const retakeBtn = document.getElementById('retakeBtn');
    retakeBtn.addEventListener('click', () => {
        quizStarted = false;
        const startHTML = `
            <div class="quiz-start">
                <h3>Cybersecurity Awareness Quiz</h3>
                <p>10 questions to test your knowledge about online safety and cyber threats</p>
                <button id="startQuizBtn" class="cta-button">Start Quiz</button>
            </div>
        `;
        quizContent.innerHTML = startHTML;
        document.getElementById('startQuizBtn').addEventListener('click', startQuiz);
    });
}

// Handle quiz next button
document.addEventListener('click', function(e) {
    if (e.target && e.target.id === 'nextBtn') {
        nextQuestion();
    }
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Learn More Buttons =====
document.querySelectorAll('.learn-more-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.awareness-card');
        const title = card.querySelector('h3').textContent;
        alert(`Learn More: ${title}\n\nFor detailed information about ${title}, please visit official cybersecurity resources or contact our team.\n\nEmail: cybershield@community.edu`);
    });
});

// ===== CTA Button Smooth Scroll =====
document.querySelectorAll('.cta-button').forEach(btn => {
    if (!btn.id) {
        btn.addEventListener('click', function() {
            if (this.textContent === 'Explore Learning') {
                document.querySelector('#threats').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});

// ===== Gallery Lightbox Effect =====
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const overlay = this.querySelector('.gallery-overlay');
        const caption = overlay.querySelector('p').textContent;
        showLightbox(img.src, caption);
    });
});

function showLightbox(imageSrc, caption) {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90vh;
    `;

    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        border-radius: 10px;
        box-shadow: 0 0 50px rgba(0, 212, 255, 0.5);
    `;

    const captionEl = document.createElement('div');
    captionEl.textContent = caption;
    captionEl.style.cssText = `
        color: #e0e7ff;
        text-align: center;
        margin-top: 1rem;
        font-size: 1.1rem;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: #e0e7ff;
        font-size: 2rem;
        cursor: pointer;
        transition: all 0.3s ease;
    `;

    closeBtn.addEventListener('click', () => {
        lightbox.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => lightbox.remove(), 300);
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => lightbox.remove(), 300);
        }
    });

    content.appendChild(closeBtn);
    content.appendChild(img);
    content.appendChild(captionEl);
    lightbox.appendChild(content);
    document.body.appendChild(lightbox);
}

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.threat-card, .awareness-card, .testimonial-card, .team-member, .gallery-item, .stat-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===== Add fadeOut keyframe for lightbox =====
if (!document.querySelector('style[data-fadeout]')) {
    const style = document.createElement('style');
    style.setAttribute('data-fadeout', 'true');
    style.textContent = `
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Initialize Quiz =====
document.addEventListener('DOMContentLoaded', initializeQuiz);

// ===== Active Navigation Link =====
window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section[id]').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#00ffff';
            link.style.textShadow = '0 0 10px rgba(0, 212, 255, 0.5)';
        } else {
            link.style.color = 'var(--text-secondary)';
            link.style.textShadow = 'none';
        }
    });
});
