// HUD JS - Animations & Interactive Effects

// Neon Cursor Glow Effect
document.addEventListener('mousemove', (e) => {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.left = `${e.pageX}px`;
    glow.style.top = `${e.pageY}px`;
    document.body.appendChild(glow);

    setTimeout(() => glow.remove(), 300);
});

// Add scroll shrink effect to header
const header = document.querySelector('.hud-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('shrink');
    } else {
        header.classList.remove('shrink');
    }
});

// Card hover ripple effect
document.querySelectorAll('.hud-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Radar Scan Animation (Optional component if used)
function startRadar() {
    const radar = document.querySelector('.radar-scan');
    if (!radar) return;

    let angle = 0;
    setInterval(() => {
        angle = (angle + 2) % 360;
        radar.style.transform = `rotate(${angle}deg)`;
    }, 30);
}

startRadar();
