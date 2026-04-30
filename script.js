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

// --- Showreel Center-Focused Carousel Logic ---
document.addEventListener('DOMContentLoaded', () => {
  const showreelVideos = [
    { url: 'https://drive.google.com/file/d/16SOTjJKjMtXxKRVTQRnHIVng4OqTaTd3/preview', thumb: 'https://drive.google.com/thumbnail?id=16SOTjJKjMtXxKRVTQRnHIVng4OqTaTd3&sz=w800', title: 'Karya Video 1' },
    { url: 'https://drive.google.com/file/d/1UJqdDGE4bxosvaCqQwf0c5y5d1m_b3XQ/preview', thumb: 'https://drive.google.com/thumbnail?id=1UJqdDGE4bxosvaCqQwf0c5y5d1m_b3XQ&sz=w800', title: 'Karya Video 2' },
    { url: 'https://drive.google.com/file/d/1bZSNl9OAN5waV5qzJTrd2hP8bwYWo5rY/preview', thumb: 'https://drive.google.com/thumbnail?id=1bZSNl9OAN5waV5qzJTrd2hP8bwYWo5rY&sz=w800', title: 'Karya Video 3' },
    { url: 'https://drive.google.com/file/d/1gKtnJSi0xpVMiehoozd5Anvvcua1wL8n/preview', thumb: 'https://drive.google.com/thumbnail?id=1gKtnJSi0xpVMiehoozd5Anvvcua1wL8n&sz=w800', title: 'Karya Video 4' },
    { url: 'https://drive.google.com/file/d/1wlEWR5ezXWHdmDqP5xkRhp1FAKArJj4z/preview', thumb: 'https://drive.google.com/thumbnail?id=1wlEWR5ezXWHdmDqP5xkRhp1FAKArJj4z&sz=w800', title: 'Karya Video 5' },
    { url: 'https://drive.google.com/file/d/1g_6uIvbjXNglAacZJoHVvbiwzTYcwCss/preview', thumb: 'https://drive.google.com/thumbnail?id=1g_6uIvbjXNglAacZJoHVvbiwzTYcwCss&sz=w800', title: 'Karya Video 6' },
    { url: 'https://drive.google.com/file/d/1oU6RdUqmI6N8OHq68vFn3QK32U5Ai5uI/preview', thumb: 'https://drive.google.com/thumbnail?id=1oU6RdUqmI6N8OHq68vFn3QK32U5Ai5uI&sz=w800', title: 'Karya Video 7' },
    { url: 'https://drive.google.com/file/d/1UXxnmfqm_v9Hju_HAEpk9OCHn3PAl3IZ/preview', thumb: 'https://drive.google.com/thumbnail?id=1UXxnmfqm_v9Hju_HAEpk9OCHn3PAl3IZ&sz=w800', title: 'Karya Video 8' }
  ];

  let activeIndex = 1; // Default active video index

  const leftTrack = document.getElementById('sr-left');
  const rightTrack = document.getElementById('sr-right');
  const mainVideoIframe = document.getElementById('mainShowreelVideo');
  const prevBtnSr = document.getElementById('sr-prev');
  const nextBtnSr = document.getElementById('sr-next');

  if (!leftTrack || !rightTrack || !mainVideoIframe) return;

  let isInitialLoad = true;

  function renderShowreel() {
    leftTrack.innerHTML = '';
    rightTrack.innerHTML = '';
    
    const activeVideo = showreelVideos[activeIndex];

    if (isInitialLoad) {
       mainVideoIframe.src = activeVideo.url.replace('autoplay=1', 'autoplay=0');
       isInitialLoad = false;
    }

    // Distribute thumbnails to left and right tracks
    showreelVideos.forEach((video, index) => {
      if (index === activeIndex) return; // Skip center video
      
      const thumbHTML = `
        <div class="sr-item" data-index="${index}">
          <div class="sr-thumb-img">
            <div class="sr-play-icon">▶</div>
            <img src="${video.thumb}" alt="Video Thumbnail ${index}">
          </div>
        </div>
      `;

      if (index < activeIndex) {
        leftTrack.insertAdjacentHTML('beforeend', thumbHTML);
      } else {
        rightTrack.insertAdjacentHTML('beforeend', thumbHTML);
      }
    });

    // Attach click events to newly rendered thumbnails
    document.querySelectorAll('.sr-item').forEach(item => {
      item.addEventListener('click', () => {
        activeIndex = parseInt(item.getAttribute('data-index'));
        mainVideoIframe.src = showreelVideos[activeIndex].url; // Load with autoplay
        renderShowreel();
      });
    });
  }

  prevBtnSr.addEventListener('click', () => {
    activeIndex = (activeIndex > 0) ? activeIndex - 1 : showreelVideos.length - 1;
    mainVideoIframe.src = showreelVideos[activeIndex].url;
    renderShowreel();
  });

  nextBtnSr.addEventListener('click', () => {
    activeIndex = (activeIndex < showreelVideos.length - 1) ? activeIndex + 1 : 0;
    mainVideoIframe.src = showreelVideos[activeIndex].url;
    renderShowreel();
  });

  renderShowreel();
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
