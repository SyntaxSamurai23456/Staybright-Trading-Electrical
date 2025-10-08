// Simple interactive behaviors: nav toggle, lightbox, gallery, back-to-top, review carousel
document.addEventListener('DOMContentLoaded', () => {

  // NAV toggle for mobile
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle && navToggle.addEventListener('click', () => {
    if(navList.style.display === 'flex') {
      navList.style.display = '';
    } else {
      navList.style.display = 'flex';
      navList.style.flexDirection = 'column';
    }
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        if(window.innerWidth < 900) { navList.style.display = ''; } // close mobile nav
      }
    });
  });

  // Lightbox for gallery
  const gallery = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  gallery && gallery.addEventListener('click', (e) => {
    const img = e.target.closest('img.gallery-item');
    if(!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || 'Gallery image';
    lightbox.style.display = 'flex';
    lightbox.setAttribute('aria-hidden', 'false');
  });

  lightboxClose && lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  });

  lightbox && lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) {
      lightboxClose.click();
    }
  });

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if(backToTop){
    backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  // Basic review carousel (auto-advance)
  const reviews = document.querySelectorAll('.review-carousel .review');
  let reviewIndex = 0;
  if(reviews.length > 0){
    reviews.forEach((r,i)=> { if(i !== 0) r.style.display = 'none'; });
    setInterval(() => {
      reviews[reviewIndex].style.display = 'none';
      reviewIndex = (reviewIndex + 1) % reviews.length;
      reviews[reviewIndex].style.display = 'block';
    }, 4500);
  }

  // Accessibility: keyboard close for lightbox (Esc)
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightbox && lightbox.style.display === 'flex') {
      lightboxClose.click();
    }
  });

});
