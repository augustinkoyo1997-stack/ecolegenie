//-- JavaScript pour interaction formulaire et navigation douce

// ============================================
// MENU HAMBURGER - RESPONSIVE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const body = document.body;
  
  if (hamburger && navLinks) {
    // Ouverture / Fermeture du menu
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      body.classList.toggle('menu-open');
    });
    
    // Fermeture du menu quand on clique sur un lien
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        body.classList.remove('menu-open');
      });
    });
    
    // Fermeture du menu quand on clique en dehors (sur l'overlay)
    body.addEventListener('click', function(e) {
      if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        body.classList.remove('menu-open');
      }
    });
    
    // Empêcher la fermeture quand on clique à l'intérieur du menu
    navLinks.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  }
});

// Smooth scroll pour liens internes
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if(targetId === "#") return;
    const targetElement = document.querySelector(targetId);
    if(targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Gestion du formulaire de contact
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const level = document.getElementById('level').value;
    
    if(!name || !email || !phone) {
      feedback.innerHTML = '<span style="color:#c0392b;">⚠️ Veuillez remplir tous les champs obligatoires.</span>';
      return;
    }
    if(!email.includes('@')) {
      feedback.innerHTML = '<span style="color:#c0392b;">📧 Email invalide.</span>';
      return;
    }
    
    // Simulation d'envoi (dans un vrai projet, appel API)
    feedback.innerHTML = '<span style="color:#1a4d2e;">✓ Demande envoyée ! Nous vous contacterons rapidement. (simulation)</span>';
    form.reset();
    setTimeout(() => { feedback.innerHTML = ''; }, 4000);
    
    // Option : afficher une notification
    const toast = document.createElement('div');
    toast.innerText = '✅ Message reçu. Merci de votre confiance !';
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = '#1a4d2e';
    toast.style.color = '#f5c542';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '50px';
    toast.style.fontWeight = 'bold';
    toast.style.zIndex = '1000';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  });
}

// Mise en évidence du lien actif selon scroll (optionnel)
const sections = document.querySelectorAll('section');
const navLinksMenu = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if(pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinksMenu.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});