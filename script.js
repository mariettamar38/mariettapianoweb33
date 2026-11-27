
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();


// Animación de carrera con los nueve fotogramas incluidos en este archivo.
(() => {
  const runner = document.getElementById('runningMarietta');
  if (!runner) return;
  const frames = [
    'assets/4d15dd958ddc6981.webp',
    'assets/33dc546cb2f9a8cc.webp',
    'assets/2f0854a1ea98b431.webp',
    'assets/8396d26d47f88b79.webp',
    'assets/6aab427243566eb3.webp',
    'assets/1c506f9fd92620d7.webp',
    'assets/c4f2836df5c9d546.webp',
    'assets/53e4fdf848a92431.webp',
    'assets/224a39b8ffe1288b.webp'
  ];
  let frame = 0;
  const startAnimation = () => {
    if (runner.dataset.animationStarted === 'yes') return;
    runner.dataset.animationStarted = 'yes';
    window.setInterval(() => {
      frame = (frame + 1) % frames.length;
      runner.src = frames[frame];
    }, 120);
  };
  if (runner.complete && runner.naturalWidth > 0) {
    startAnimation();
  } else {
    runner.addEventListener('load', startAnimation, { once: true });
  }
})();



// Abre el juego independiente en otra pestaña.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href="#abrir-juego-piano-marietta"]').forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const gameTab = window.open('juego/index.html', '_blank');
      if (!gameTab) alert('Activa las ventanas emergentes para abrir Piano Marietta.');
    });
  });
});
