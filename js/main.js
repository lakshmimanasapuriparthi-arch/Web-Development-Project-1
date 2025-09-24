// =========================
// Smooth Scroll for Navbar
// =========================
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =========================
// Gallery Modal
// =========================
const galleryModal = new bootstrap.Modal(document.getElementById('galleryModal'));
const modalImg = document.querySelector('#galleryModal img');

document.querySelectorAll('.gallery-thumb').forEach(img => {
  img.addEventListener('click', () => {
    // Use data-src if provided, otherwise use src
    modalImg.src = img.dataset.src || img.src;
    galleryModal.show();
  });
});

// =========================
// Contact Form Submission
// =========================
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Simple alert (you can replace with backend integration)
  alert(`Thank you, ${name}! Your message has been sent.`);

  // Reset form
  contactForm.reset();
});
