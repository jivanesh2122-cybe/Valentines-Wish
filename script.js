// 1. Anniversary Logic - Counting your 3 years together
const anniversary = new Date(2023, 10, 8); // Feb 14, 2023

function updateCounter() {
    const diff = new Date() - anniversary;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    document.getElementById('counter').innerHTML = `${days}d ${hours}h ${mins}m ${secs}s`;
}
setInterval(updateCounter, 1000);
updateCounter();

// 2. Typewriter Effect
const message = "Three years ago in school, everything changed. Through the fights and the laughs, we chose each other more every day. Happy 3rd Year Valentine's Day Babyy!😘❤️";
let charIndex = 0;
function typeLetter() {
    if (charIndex < message.length) {
        document.getElementById("love-letter").innerHTML += message.charAt(charIndex);
        charIndex++; setTimeout(typeLetter, 50);
    }
}

// 3. Scroll & Interaction Listeners
const music = document.getElementById('bg-music');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.contains(document.getElementById('love-letter'))) {
                if (charIndex === 0) typeLetter();
            }
            music.play().catch(() => {});
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll('.content').forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
    const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    const rose = document.getElementById('rose');
    rose.style.fontSize = `${50 + (scrollPct * 350)}px`;
    rose.style.transform = `translate(-50%, -50%) rotate(${scrollPct * 360}deg)`;
});

// 4. Heart Rain & Final Reveal
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('falling-heart');
    heart.innerHTML = '🤍';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

document.getElementById('final-surprise').addEventListener('click', () => {
    document.getElementById('final-quote').classList.add('reveal');
    document.getElementById('final-surprise').style.display = 'none';
    setInterval(createHeart, 200);
    document.body.style.background = "#c0324c";
    alert("3 Years down, a lifetime to go! ❤️");
});

document.getElementById('music-control').addEventListener('click', () => {
    music.paused ? music.play() : music.pause();
});