// ===================================================
//   CV. RIMBA BERSAMA – MAIN JAVASCRIPT
// ===================================================

document.addEventListener('DOMContentLoaded', () => {

  // ─── Navbar Scroll Behavior ───
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
    checkBackToTop();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ─── Active Nav Highlight ───
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 80 + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (navLink) {
        if (window.scrollY + 200 >= top && window.scrollY + 200 < bottom) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  }

  // ─── Back to Top ───
  const backToTop = document.getElementById('back-to-top');
  function checkBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }

  // ─── Smooth Scroll Anchors ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Hero Particles ───
  const particlesContainer = document.getElementById('hero-particles');
  function createParticle() {
    const particle = document.createElement('div');
    const size = Math.random() * 6 + 2;
    const isLeaf = Math.random() > 0.5;
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: rgba(76,175,80,${Math.random() * 0.4 + 0.1});
      border-radius: ${isLeaf ? '50% 10% 50% 10%' : '50%'};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100 + 100}%;
      animation: particleFloat ${Math.random() * 12 + 8}s linear infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    particlesContainer.appendChild(particle);
  }
  for (let i = 0; i < 25; i++) createParticle();

  // ─── Scroll Reveal ───
  const revealElements = document.querySelectorAll(
    '.why-card, .product-card, .stat-item, .testimonial-card, .about-side-card, .export-card, .gallery-item, .compliance-item, .contact-item'
  );
  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealElements.forEach(el => observer.observe(el));

  // ─── About Tabs ───
  const aboutTabs = document.querySelectorAll('.about-tab');
  aboutTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      aboutTabs.forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.about-tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    });
  });

  // ─── Gallery Filter ───
  const filterBtns = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
          item.style.opacity = '1';
        } else {
          item.style.opacity = '0';
          setTimeout(() => {
            if (!item.matches('[data-category="' + filter + '"]') && filter !== 'all') {
              item.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });

  // ─── Stats Counter ───
  const statItems = document.querySelectorAll('.stat-item');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statItems.forEach((item, index) => {
        const target = parseInt(item.dataset.target);
        const suffix = item.dataset.suffix || '';
        const numEl = document.getElementById(`stat-${index}`);
        animateCounter(numEl, 0, target, 2000, suffix);
      });
    }
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats');
  if (statsSection) statsObserver.observe(statsSection);

  function animateCounter(el, start, end, duration, suffix) {
    const startTime = performance.now();
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // ─── Testimonial Slider ───
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');
  const dotsContainer = document.getElementById('testi-dots');
  const cards = document.querySelectorAll('.testimonial-card');
  let currentIndex = 0;
  let cardWidth = 0;
  let visibleCards = 3;
  let maxIndex = 0;
  let autoplayTimer;

  function initSlider() {
    const containerWidth = track.parentElement.offsetWidth;
    if (window.innerWidth <= 768) {
      visibleCards = 1;
    } else if (window.innerWidth <= 1100) {
      visibleCards = 2;
    } else {
      visibleCards = 3;
    }
    maxIndex = Math.max(0, cards.length - visibleCards);
    cardWidth = containerWidth / visibleCards;
    cards.forEach(card => {
      card.style.minWidth = `${cardWidth - 24}px`;
    });
    renderDots();
    goTo(0);
  }

  function renderDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    track.style.transform = `translateX(-${currentIndex * (cardWidth)}px)`;
    document.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  prevBtn.addEventListener('click', () => { goTo(currentIndex - 1); resetAutoplay(); });
  nextBtn.addEventListener('click', () => { goTo(currentIndex + 1); resetAutoplay(); });

  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      if (currentIndex >= maxIndex) goTo(0);
      else goTo(currentIndex + 1);
    }, 5000);
  }
  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  initSlider();
  startAutoplay();
  window.addEventListener('resize', initSlider);

  // ─── Product Modal Data ───
  const productData = {
    merbau: {
      name: 'Merbau Decking',
      badge: 'Bestseller',
      tag: '🌿 Premium Hardwood',
      img: 'assets/products/merbau.jpg',
      desc: 'Merbau (Intsia bijuga) is a premium tropical hardwood native to the Indo-Pacific region. Prized for its rich reddish-brown to dark brown color, high natural oil content, and exceptional durability, Merbau is one of the most sought-after species for outdoor decking worldwide.',
      apps: ['Residential outdoor decking', 'Pool surrounds & terraces', 'Commercial boardwalks', 'Resort & hospitality decking', 'Export to USA & Europe'],
      adv: ['Naturally oil-rich for weather resistance', 'Excellent hardness & stability', 'Beautiful warm reddish-brown tones', 'Low maintenance requirements', 'Resistant to termites & fungi'],
      specs: [
        { label: 'Janka Hardness', val: '1,925 lbf' },
        { label: 'Durability Class', val: 'Class I' },
        { label: 'Moisture Content', val: '≤ 18%' },
        { label: 'Standard Size', val: '90×19mm / 140×19mm' },
        { label: 'Length', val: '1.2m – 5.7m' },
        { label: 'Finish Options', val: 'Rough, Planed, S4S' }
      ],
      export: 'Available for export to USA, Europe, Australia, and other international markets. Full documentation provided including SVLK, Phytosanitary Certificate, and Certificate of Origin.',
    },
    ulin: {
      name: 'Ulin Decking',
      badge: 'Premium',
      tag: '🌿 Ultra-Premium Hardwood',
      img: 'assets/products/ulin.jpg',
      desc: 'Ulin (Eusideroxylon zwageri), also known as Borneo Ironwood or "Wood of Stone", is one of the hardest and most durable tropical hardwoods in the world. Its natural durability and water resistance make it the ultimate choice for demanding outdoor applications.',
      apps: ['Marine & coastal decking', 'Wharf & dock construction', 'High-traffic commercial decking', 'Premium villa & resort decking', 'Structural outdoor applications'],
      adv: ['Exceptionally hard — one of the hardest woods globally', 'Outstanding resistance to saltwater & moisture', 'Extremely long lifespan (50+ years)', 'Dark, rich natural color that matures beautifully', 'Naturally insect and rot resistant'],
      specs: [
        { label: 'Janka Hardness', val: '2,690 lbf' },
        { label: 'Durability Class', val: 'Class I (Exceptional)' },
        { label: 'Moisture Content', val: '≤ 18%' },
        { label: 'Standard Size', val: '90×19mm / 140×19mm' },
        { label: 'Length', val: '1.2m – 5.7m' },
        { label: 'Finish Options', val: 'Rough, Planed, S4S' }
      ],
      export: 'Limited availability — subject to SVLK certification and CITES compliance. Export available with complete documentation to USA and international markets.',
    },
    bengkirai: {
      name: 'Bengkirai Decking',
      badge: 'Popular',
      tag: '🌿 Premium Hardwood',
      img: 'assets/products/bengkirai.jpg',
      desc: 'Bengkirai (Shorea laevis), also known as Balau, is a highly popular tropical hardwood from Borneo. It offers an excellent balance of durability, strength, and value, making it the top choice for large-scale decking projects both domestically and for export.',
      apps: ['Residential garden decking', 'Commercial project decking', 'Hotel & resort applications', 'Outdoor walkways & paths', 'Export decking projects'],
      adv: ['High strength-to-weight ratio', 'Good natural durability and weather resistance', 'Excellent machining properties', 'Wide availability in large quantities', 'Competitive pricing for large projects'],
      specs: [
        { label: 'Janka Hardness', val: '1,750 lbf' },
        { label: 'Durability Class', val: 'Class I–II' },
        { label: 'Moisture Content', val: '≤ 18%' },
        { label: 'Standard Size', val: '90×19mm / 140×19mm' },
        { label: 'Length', val: '1.2m – 5.7m' },
        { label: 'Finish Options', val: 'Rough, Planed, S4S' }
      ],
      export: 'One of our highest-volume export products. Regular shipments to USA, Netherlands, Belgium, and Australia with full documentation.',
    },
    keruing: {
      name: 'Keruing Decking',
      badge: 'Reliable',
      tag: '🌿 Quality Hardwood',
      img: 'assets/products/keruing.jpg',
      desc: 'Keruing (Dipterocarpus spp.) is a reliable and widely available Indonesian tropical hardwood offering solid performance for residential and commercial decking applications. It provides a dependable option with good durability at an accessible price point.',
      apps: ['Residential decking & patios', 'Commercial walkways', 'Garden decking areas', 'Budget-conscious large projects', 'Domestic market applications'],
      adv: ['Good durability and structural strength', 'Readily available in consistent supply', 'Cost-effective for large volume orders', 'Easy to work with standard tooling', 'Accepts finishes and stains well'],
      specs: [
        { label: 'Janka Hardness', val: '1,270 lbf' },
        { label: 'Durability Class', val: 'Class II' },
        { label: 'Moisture Content', val: '≤ 18%' },
        { label: 'Standard Size', val: '90×19mm / 140×19mm' },
        { label: 'Length', val: '1.2m – 5.7m' },
        { label: 'Finish Options', val: 'Rough, Planed, S4S' }
      ],
      export: 'Available for export with full documentation. Good option for budget-conscious international projects requiring tropical hardwood quality.',
    },
    ironwood: {
      name: 'Ironwood Decking',
      badge: 'Elite',
      tag: '🌿 Elite Hardwood',
      img: 'assets/products/ironwood.jpg',
      desc: 'Ironwood represents the pinnacle of tropical hardwood performance. With the highest density and hardness of any Indonesian hardwood species, Ironwood decking is engineered for maximum lifespan in the most demanding outdoor environments.',
      apps: ['Heavy-traffic commercial decking', 'Industrial & marine applications', 'High-end resort & hotel decking', 'Outdoor structural decking', 'Export to demanding markets'],
      adv: ['Highest density & hardness of all species', 'Superior resistance to all weather conditions', 'Virtually impervious to rot and insects', 'Unmatched lifespan (80+ years)', 'Premium natural appearance'],
      specs: [
        { label: 'Janka Hardness', val: '3,260 lbf' },
        { label: 'Durability Class', val: 'Class I (Maximum)' },
        { label: 'Moisture Content', val: '≤ 18%' },
        { label: 'Standard Size', val: '90×19mm / 140×19mm' },
        { label: 'Length', val: '1.2m – 5.7m' },
        { label: 'Finish Options', val: 'Rough, Planed, S4S' }
      ],
      export: 'Premium export product with limited availability. Full certification and documentation. Preferred by luxury projects in USA and European markets.',
    },
    custom: {
      name: 'Custom Export Wood',
      badge: 'Custom',
      tag: '⚙️ Custom Order',
      img: 'assets/products/custom.jpg',
      desc: 'We offer fully custom wood specifications tailored for your specific project or import requirements. Whether you need specific dimensions, species combinations, custom grading, or special packaging, our team can accommodate your exact needs.',
      apps: ['International import/export orders', 'OEM manufacturing supply', 'Architectural custom specifications', 'Large-volume construction projects', 'Specialty wood product orders'],
      adv: ['Any species available on request', 'Custom dimensions and tolerances', 'Flexible grading options (Select, Standard, Rustic)', 'Custom packaging & labeling', 'Dedicated export coordination team'],
      specs: [
        { label: 'Species', val: 'Any Indonesian hardwood' },
        { label: 'Dimensions', val: 'Fully customizable' },
        { label: 'Grading', val: 'Select / Standard / Rustic' },
        { label: 'Min. Order', val: 'By agreement' },
        { label: 'Lead Time', val: '2–8 weeks depending on spec' },
        { label: 'Packaging', val: 'Custom as required' }
      ],
      export: 'Full export capability with complete documentation package including SVLK, Phytosanitary, Certificate of Origin, Fumigation, and any other certificates required by destination country.',
    }
  };

  // ─── Modal Functions ───
  window.openModal = function(productKey) {
    const data = productData[productKey];
    if (!data) return;

    document.getElementById('modal-img').src = data.img;
    document.getElementById('modal-img').alt = data.name;
    document.getElementById('modal-badge').textContent = data.badge;
    document.getElementById('modal-tag').textContent = data.tag;
    document.getElementById('modal-title').textContent = data.name;
    document.getElementById('modal-desc').textContent = data.desc;
    document.getElementById('modal-export').textContent = data.export;

    const appsList = document.getElementById('modal-apps');
    appsList.innerHTML = data.apps.map(a => `<li>${a}</li>`).join('');

    const advList = document.getElementById('modal-adv');
    advList.innerHTML = data.adv.map(a => `<li>${a}</li>`).join('');

    const specsGrid = document.getElementById('modal-specs');
    specsGrid.innerHTML = data.specs.map(s => `
      <div class="spec-item">
        <strong>${s.label}</strong>
        <span>${s.val}</span>
      </div>
    `).join('');

    const waMsg = encodeURIComponent(`Hello, I'm interested in ${data.name} from CV. Rimba Bersama. Please provide more details.`);
    document.getElementById('modal-inquiry-btn').href = `https://wa.me/6281336487771?text=${waMsg}`;

    document.getElementById('product-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function(e) {
    if (e.target === document.getElementById('product-modal')) {
      closeModalBtn();
    }
  };

  window.closeModalBtn = function() {
    document.getElementById('product-modal').classList.remove('open');
    document.body.style.overflow = '';
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModalBtn();
  });

  // ─── Contact Form Submission ───
  window.submitForm = function(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const success = document.getElementById('form-success');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.disabled = false;
      success.style.display = 'flex';
      document.getElementById('contact-form').reset();

      // Build WhatsApp message from form
      const name = document.getElementById('form-name').value || 'Customer';
      const product = document.getElementById('form-product').value || 'your products';
      const message = document.getElementById('form-message').value || '';
      const waText = encodeURIComponent(`Hello CV. Rimba Bersama,\n\nMy name is ${name}.\nI'm interested in: ${product}\n\n${message}`);

      // Optionally auto-open WhatsApp
      setTimeout(() => {
        window.open(`https://wa.me/6281336487771?text=${waText}`, '_blank');
      }, 1000);
    }, 1200);
  };

  // ─── Back to Top ───
  window.scrollToTop = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ─── Floating button pulse animation ───
  const floatBtns = document.querySelectorAll('.float-btn');
  setInterval(() => {
    floatBtns.forEach(btn => {
      btn.style.transform = 'scale(1.08)';
      setTimeout(() => { btn.style.transform = ''; }, 200);
    });
  }, 4000);

  // ─── Section reveal on scroll ───
  const sectionHeaders = document.querySelectorAll('.section-header, .about-content, .about-visual');
  sectionHeaders.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Initial check
  updateActiveNav();
  checkBackToTop();
});
