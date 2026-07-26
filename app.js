// JIPAF 2026 – app.js

// ── Hamburger menu toggle ──────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('main-nav');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu and switch panels when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    // Prevent default jump anchor behavior
    e.preventDefault();

    // Remove active class from all links
    navLinks.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    // Add active class to clicked link
    link.classList.add('active');

    // Close hamburger
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');

    // Panel switching
    const targetId = link.getAttribute('href').substring(1);
    const targetPanel = document.getElementById(targetId);

    if (targetPanel) {
      document.querySelectorAll('.panel').forEach(panel => {
        panel.classList.remove('active');
      });
      targetPanel.classList.add('active');
      updateNavbarState();
    }
  });
});

// Update navbar state class depending on whether Home is active
function updateNavbarState() {
  const navbar = document.getElementById('navbar');
  const homePanel = document.getElementById('home');
  if (navbar && homePanel) {
    if (homePanel.classList.contains('active')) {
      navbar.classList.add('navbar--transparent');
    } else {
      navbar.classList.remove('navbar--transparent');
    }
  }
}

// Logo click switches to home
const logoLink = document.getElementById('logo-link');
if (logoLink) {
  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    const homeLink = document.getElementById('nav-home');
    if (homeLink) homeLink.click();
  });
}
// Expandable events toggle
document.querySelectorAll('.collapsible-event').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
  });
});

// Initial check on load
updateNavbarState();

// ── Tile hover micro-animation stagger on load ─────────
const tiles = document.querySelectorAll('.tile');
tiles.forEach((tile, i) => {
  tile.style.opacity = '0';
  tile.style.transform = 'translateY(18px)';
  tile.style.transition = `opacity 0.55s ease ${i * 0.07}s, transform 0.55s ease ${i * 0.07}s`;
  setTimeout(() => {
    tile.style.opacity = '1';
    tile.style.transform = 'translateY(0)';
  }, 100);
});
