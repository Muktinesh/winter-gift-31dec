function updateCounters() {
    const now = new Date();
    const chatStart = new Date('2025-06-05T00:00:00');
    const loveStart = new Date('2026-07-06T00:00:00');

    const msPerDay = 1000 * 60 * 60 * 24;
    const chatDays = Math.max(1, Math.floor((now - chatStart) / msPerDay));
    const loveDays = Math.max(1, Math.floor((now - loveStart) / msPerDay));

    document.getElementById('chat-days').textContent = chatDays;
    document.getElementById('love-days').textContent = loveDays;
}
updateCounters();

const tracks = new Array(
    { tag: 'TOP TRACK • 75 PLAYS', title: '1985 - Bo Burnham', src: 'music/1985.mp3' },
    { tag: 'FAVORITE • #2', title: '500 Miles - Peter, Paul and Mary', src: 'music/500miles.mp3' },
    { tag: 'FAVORITE • #3', title: "Ulterior Motives - Who's Who", src: 'music/ulterior.mp3' }
);
let currentTrack = 0;

const musicToggle = document.getElementById('music-toggle');
const nextTrackBtn = document.getElementById('next-track-btn');
const musicIcon = document.getElementById('music-icon');
const musicTag = document.getElementById('music-tag');
const musicTitle = document.getElementById('music-title');
const equalizer = document.getElementById('equalizer');
const bgAudio = document.getElementById('bg-audio');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (!isPlaying) {
        bgAudio.play().catch(() => { });
        musicIcon.textContent = '❚❚';
        equalizer.classList.add('playing');
        isPlaying = true;
    } else {
        bgAudio.pause();
        musicIcon.textContent = '▶';
        equalizer.classList.remove('playing');
        isPlaying = false;
    }
});

nextTrackBtn.addEventListener('click', () => {
    currentTrack = (currentTrack + 1) % tracks.length;
    musicTag.textContent = tracks[currentTrack].tag;
    musicTitle.textContent = tracks[currentTrack].title;
    bgAudio.src = tracks[currentTrack].src;
    if (isPlaying) {
        bgAudio.play().catch(() => { });
    }
});

const compliments = new Array(
    'Твоя улыбка и смех во всю голосину - лучшее, что со мной случалось ❤️',
    'Ты выглядишь потрясающе, и твой вкус в одежде - это отдельный вид искусства ✨',
    'Я очень горжусь тем, как ты стараешься в учёбе и идёшь вперёд, даже когда тяжело 🦊',
    'Очень жду дня, когда смогу обнять тебя и наконец-то почувствовать вживую твой любимый кофейный аромат и духи Сабрины Карпентер ☕',
    'Мне безумно уютно с тобой - даже просто болтать по видео, пока ты готовишь на кухне 🍈',
    'Ты не обязана всегда быть железной - я рядом и очень тебя люблю 💛'
);
let lastCompliment = -1;

document.getElementById('compliment-btn').addEventListener('click', () => {
    let idx;
    do {
        idx = Math.floor(Math.random() * compliments.length);
    } while (idx === lastCompliment);
    lastCompliment = idx;
    document.getElementById('compliment-text').textContent = compliments[idx];
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

document.querySelectorAll('.zoomable').forEach((item) => {
    item.addEventListener('click', () => {
        const img = item.tagName === 'IMG' ? item : item.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxCaption.textContent = item.dataset.caption || img.alt || '';
        lightbox.classList.add('open');
    });
});

document.getElementById('lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('open');
});
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
});

const openBtn = document.getElementById('open-letter-btn');
const closeBtn = document.getElementById('close-letter-btn');
const envelope = document.getElementById('envelope');
const letterPaper = document.getElementById('letter-paper');

openBtn.addEventListener('click', () => {
    envelope.classList.add('hidden');
    letterPaper.classList.add('open');
    launchConfetti();
});

closeBtn.addEventListener('click', () => {
    letterPaper.classList.remove('open');
    envelope.classList.remove('hidden');
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    },
    { threshold: 0.12 }
);
document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

const snowCanvas = document.getElementById('snow-canvas');
const sCtx = snowCanvas.getContext('2d');
const confCanvas = document.getElementById('confetti-canvas');
const cCtx = confCanvas.getContext('2d');

let width = (snowCanvas.width = confCanvas.width = window.innerWidth);
let height = (snowCanvas.height = confCanvas.height = window.innerHeight);

window.addEventListener('resize', () => {
    width = snowCanvas.width = confCanvas.width = window.innerWidth;
    height = snowCanvas.height = confCanvas.height = window.innerHeight;
});

const flakes = Array.from({ length: 55 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + 0.8,
    speedY: Math.random() * 0.7 + 0.3,
    speedX: (Math.random() - 0.5) * 0.3
}));

function drawSnow() {
    sCtx.clearRect(0, 0, width, height);
    sCtx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    sCtx.beginPath();
    flakes.forEach((f) => {
        sCtx.moveTo(f.x, f.y);
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        f.y += f.speedY;
        f.x += f.speedX;
        if (f.y > height) {
            f.y = -5;
            f.x = Math.random() * width;
        }
    });
    sCtx.fill();
    requestAnimationFrame(drawSnow);
}
drawSnow();

let confettiParticles = new Array();
function launchConfetti() {
    const colors = new Array('#e09f5a', '#d96b8a', '#8b68d8', '#f3eff7');
    confettiParticles = Array.from({ length: 90 }, () => ({
        x: width / 2,
        y: height / 2,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.8) * 14,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 100
    }));
    animateConfetti();
}

function animateConfetti() {
    cCtx.clearRect(0, 0, width, height);
    confettiParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.life -= 1.2;
        cCtx.fillStyle = p.color;
        cCtx.globalAlpha = Math.max(0, p.life / 100);
        cCtx.fillRect(p.x, p.y, p.size, p.size * 0.6);
    });
    confettiParticles = confettiParticles.filter((p) => p.life > 0);
    if (confettiParticles.length > 0) requestAnimationFrame(animateConfetti);
    document.querySelectorAll('.f2f-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const dialog = document.getElementById('f2f-dialog');
            if (btn.dataset.reply === 'brian') {
                dialog.textContent = '[SYSTEM] Включена новая серия Брайана. Уровень комфортика 667, скримеры больше не робят и мы ржем❤️';
            } else {
                dialog.textContent = '[SYSTEM] Дверь проверена, всё закрыто. В этой комнате только ты, кофе и спокойствие✨';
            }
        });
    });
}
