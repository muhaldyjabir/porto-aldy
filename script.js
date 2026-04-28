// ============================================
// PORTFOLIO JS — Muh. Aldy Jabir
// ============================================

// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// --- Mobile Navigation ---
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navOverlay.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

function closeNav() {
  navLinks.classList.remove('open');
  navOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// --- Realistic Flipbook Logic (st-page-flip) ---
document.addEventListener('DOMContentLoaded', function() {
  const flipBookContainer = document.getElementById('portfolioBook');
  if (!flipBookContainer) return;

  const pageFlip = new St.PageFlip(flipBookContainer, {
    width: 450, // Base page width
    height: 636, // Base page height (approx 1:1.414 aspect ratio)
    size: "stretch", // Allows the book to stretch up to max sizes
    minWidth: 315,
    maxWidth: 600,
    minHeight: 420,
    maxHeight: 850,
    maxShadowOpacity: 0.5, // Realistic shadow intensity
    showCover: false, // Start directly with a two-page spread (Page 0 on left, Page 1 on right)
    mobileScrollSupport: false, // Prevents native scrolling while flipping on mobile
    usePortrait: true // Single-page view on mobile
  });

  // Load all pages inside the container
  pageFlip.loadFromHTML(document.querySelectorAll('.page'));

  // Controls UI logic
  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  const currentSpan = document.getElementById('page-current');
  const totalSpan = document.getElementById('page-total');

  // Swipe Hint Logic
  const swipeHint = document.getElementById('swipeHint');
  let hasInteracted = false;

  // Show hint on mobile after a short delay if no interaction
  setTimeout(() => {
    if (!hasInteracted) {
      swipeHint.classList.add('show');
    }
  }, 1500);

  // Hide hint when user interacts
  const hideHint = () => {
    if (!hasInteracted) {
      hasInteracted = true;
      swipeHint.classList.remove('show');
    }
  };

  // Event triggered when flipping starts/changes page
  pageFlip.on('flip', (e) => {
    hideHint();
    // e.data is the current page index (0-indexed)
    currentSpan.textContent = e.data + 1;
  });

  // When initial state is set
  pageFlip.on('changeState', (e) => {
    if (e.data === 'read') {
      const pageCount = pageFlip.getPageCount();
      totalSpan.textContent = pageCount;
    }
  });

  // Tap anywhere on right/left side to flip (especially useful for mobile)
  flipBookContainer.addEventListener('click', (e) => {
    hideHint();
    // Ignore clicks on control buttons to avoid double triggering
    if (e.target.closest('.flip-book-controls')) return;
    
    const rect = flipBookContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    
    // If clicked on the right half, flip next. If left half, flip prev.
    if (clickX > rect.width / 2) {
      pageFlip.flipNext();
    } else {
      pageFlip.flipPrev();
    }
  });

  // Button Listeners
  prevBtn.addEventListener('click', () => {
    hideHint();
    pageFlip.flipPrev();
  });

  nextBtn.addEventListener('click', () => {
    hideHint();
    pageFlip.flipNext();
  });
});

// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));



// --- Profile Image Fallback ---
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.onerror = function () {
    this.style.background = 'linear-gradient(135deg, var(--teal-700), var(--teal-500))';
    this.style.display = 'flex';
    this.style.alignItems = 'center';
    this.style.justifyContent = 'center';
    this.alt = '';
    // Create a placeholder
    const wrapper = this.parentElement;
    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
      width: 100%; aspect-ratio: 4/5; border-radius: 16px;
      background: linear-gradient(135deg, #115e5e, #1a8585);
      display: flex; align-items: center; justify-content: center;
      font-size: 5rem; color: rgba(255,255,255,0.3);
      box-shadow: 0 8px 32px rgba(0,0,0,0.12);
    `;
    placeholder.textContent = 'AJ';
    placeholder.style.fontFamily = "'Playfair Display', serif";
    placeholder.style.fontWeight = '700';
    this.replaceWith(placeholder);
  };
}
