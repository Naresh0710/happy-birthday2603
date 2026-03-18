const mainBtn = document.getElementById('mainGiftBtn');
const content = document.getElementById('giftContent');
const song = document.getElementById('birthdaySong');

mainBtn.addEventListener('click', () => {
    content.classList.remove('hidden');
    mainBtn.style.display = 'none';
    
    // Play the attached music (music.mpeg)
    song.play().catch(e => {
        console.log("Audio playback failed. Ensure the file exists and is named music.mpeg");
    });

    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });

    setInterval(createHeart, 300);
});

document.getElementById('btnTab1').addEventListener('click', function() {
    switchTab('Gift1', this);
});

document.getElementById('btnTab2').addEventListener('click', function() {
    switchTab('Gift2', this);
});

function switchTab(tabId, clickedBtn) {
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active-pane'));
    document.querySelectorAll('.tab-link').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active-pane');
    clickedBtn.classList.add('active');
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}