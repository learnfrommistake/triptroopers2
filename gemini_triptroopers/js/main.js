document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Hamburger Toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Mobile Dropdown Toggle
  document.querySelectorAll('.dropdown > .nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // 2. Home Page Quick Search Form Redirect
  const quickSearchForm = document.getElementById('quickSearchForm');
  if (quickSearchForm) {
    quickSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dest = document.getElementById('destSelect').value;
      window.location.href = `services.html?cat=${encodeURIComponent(dest)}`;
    });
  }

  // 3. Services Page Category Filter (Buttons + URL Query Support)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const packageItems = document.querySelectorAll('.package-item');

  function applyFilter(category) {
    if (!packageItems.length) return;

    filterBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === category);
    });

    packageItems.forEach((card) => {
      const cardCats = card.dataset.category.split(' ');
      if (category === 'all' || cardCats.includes(category)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter);
      });
    });

    // Check URL parameter ?cat=vietnam / thailand / dubai / india / international
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('cat') || 'all';
    applyFilter(initialCat);
  }

  // 4. Contact Form Handling & URL Pre-fill
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const pkgParam = params.get('pkg');
    const destSelect = document.getElementById('destination');

    if (pkgParam && destSelect) {
      if (pkgParam.includes('Vietnam')) destSelect.value = 'Vietnam Tour Package';
      else if (pkgParam.includes('Thailand') || pkgParam.includes('Bangkok')) destSelect.value = 'Thailand Tour Package';
      else if (pkgParam.includes('Dubai')) destSelect.value = 'Dubai Tour Package';
      else if (pkgParam.includes('Kashmir')) destSelect.value = 'Kashmir Tour Package';
      else if (pkgParam.includes('Kerala')) destSelect.value = 'Kerala Tour Package';
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value;
      const responseEl = document.getElementById('formResponse');
      responseEl.textContent = `Thank you, ${name}! Our Triptroopers specialist will contact you shortly with your customized tour quote.`;
      responseEl.style.display = 'block';
      contactForm.reset();
    });
  }
});
