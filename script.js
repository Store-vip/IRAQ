document.addEventListener('DOMContentLoaded', async () => {
  // --- Background Stars ---
  const starsContainer = document.getElementById('stars-container');
  for(let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.setProperty('--dur', (Math.random() * 3 + 2) + 's');
    star.style.animationDelay = (Math.random() * 5) + 's';
    starsContainer.appendChild(star);
  }

  // --- Load Configuration with Fallback ---
  const loadData = (cfg) => {
    document.getElementById('profile-name').textContent = cfg.queenName || 'IRAQ ‹ Hs';
    document.getElementById('profile-bio').textContent = cfg.queenSubtitle || 'أُصِبت فِي حَرَم الغَباءُ ذَكَاءً 💭 .';
    document.getElementById('agency-name').textContent = cfg.agencyName || 'مجلس الأكابر ᴴ ˢ';
  };

  try {
    const res = await fetch('../config.json');
    if(!res.ok) throw new Error("Network not ok");
    const cfg = await res.json();
    loadData(cfg);
  } catch (err) {
    console.warn("Could not fetch config.json (expected if opened locally via file://). Using default VIP data.", err);
    // Hardcoded fallback data based on user's VIP profile
    loadData({
      queenName: 'IRAQ ‹ Hs',
      queenSubtitle: 'أُصِبت فِي حَرَم الغَباءُ ذَكَاءً 💭 .',
      agencyName: 'مجلس الأكابر ᴴ ˢ',
      queenPhoto: '../queen/queen-photo.jpg'
    });
  }

  // --- Voting Logic ---
  const voteBtn = document.getElementById('vote-btn');
  const voteCountEl = document.getElementById('vote-count');
  
  let currentVotes = parseInt(localStorage.getItem('vip_votes_new') || '1450', 10);
  
  const updateVoteDisplay = () => {
    voteCountEl.textContent = currentVotes.toLocaleString();
  };
  updateVoteDisplay();

  voteBtn.addEventListener('click', (e) => {
    currentVotes++;
    localStorage.setItem('vip_votes_new', currentVotes);
    
    // Animate Number
    voteCountEl.classList.remove('pop');
    void voteCountEl.offsetWidth; // trigger reflow
    voteCountEl.classList.add('pop');
    
    setTimeout(() => {
      voteCountEl.classList.remove('pop');
    }, 200);

    updateVoteDisplay();
    
    // Massive Particle Explosion
    const rect = voteBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    
    const colors = ['#ffd700', '#ff007f', '#00e5ff', '#ffffff'];
    for (let i = 0; i < 15; i++) {
      createParticle(x, y, colors[Math.floor(Math.random() * colors.length)]);
    }
  });

  function createParticle(x, y, color) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.background = color;
    document.body.appendChild(particle);
    
    const size = Math.random() * 8 + 4;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    particle.style.left = `${x - size/2}px`;
    particle.style.top = `${y - size/2}px`;
    
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 150 + 50;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - Math.random() * 100; // upward bias
    
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    
    setTimeout(() => particle.remove(), 1000);
  }
});
