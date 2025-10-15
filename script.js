// ===========================
// İl göstəricisi
// ===========================
document.getElementById("year").textContent = new Date().getFullYear();

// ===========================
// Başlıq animasiyası (5 saniyədə təkrar)
// ===========================
document.addEventListener("DOMContentLoaded", function() {
  const titles = document.querySelectorAll('.animated-title');
  
  function animateTitles() {
    titles.forEach(title => {
      const text = title.getAttribute('data-text');
      title.textContent = '';
      
      text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.opacity = 0;
        span.style.display = 'inline-block';
        span.style.transform = 'translateY(-20px)';
        span.style.color = '#ffe749';
        span.style.animation = `dropLetter 0.5s forwards`;
        span.style.animationDelay = (index * 0.08) + 's';
        title.appendChild(span);
      });
    });
  }

  animateTitles();
  setInterval(animateTitles, 5000);
});

// ===========================
// Səs effektləri
// ===========================
const hoverSounds = [
  new Audio('hover1.mp3'),
  new Audio('hover2.mp3')
];

const clickSounds = [
  new Audio('click1.mp3'),
  new Audio('click2.mp3')
];

const hoverElements = document.querySelectorAll('.skills li, .project-card');

hoverElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    const sound = hoverSounds[Math.floor(Math.random() * hoverSounds.length)];
    sound.currentTime = 0;
    sound.play();
  });

  el.addEventListener('click', () => {
    const sound = clickSounds[Math.floor(Math.random() * clickSounds.length)];
    sound.currentTime = 0;
    sound.play();
  });
});
