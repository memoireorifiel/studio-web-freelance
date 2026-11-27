const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const yearEl = document.getElementById('year');
const offerSelect = document.getElementById('offerSelect');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

document.querySelectorAll('[data-offer]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (offerSelect) {
      offerSelect.value = btn.getAttribute('data-offer');
    }
  });
});

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = data.get('name');
    const email = data.get('email');
    const offer = data.get('offer');
    const message = data.get('message');

    const subject = encodeURIComponent(`Demande site web - ${name} (${offer})`);
    const body = encodeURIComponent(
      `Nom / Entreprise : ${name}\nE-mail : ${email}\nFormule : ${offer}\n\nBesoin :\n${message}`
    );

    window.location.href = `mailto:juniorkipik@gmail.com?subject=${subject}&body=${body}`;
    if (formStatus) {
      formStatus.textContent =
        'Votre logiciel de messagerie va s’ouvrir avec le message pré-rempli.';
    }
  });
}
