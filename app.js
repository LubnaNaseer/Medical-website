const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('navbar-cta');

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');   // show/hide
    navMenu.classList.toggle('flex');     // make flex
    navMenu.classList.toggle('flex-col'); // stack vertically on mobile
  });