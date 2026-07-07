(function(){
  'use strict';

  // Configure image URLs here — replace with your own URLs.
  const HOME_IMAGES = {
    'hero-bg': 'https://images.unsplash.com/photo-1526401485004-7e7b1f7c6bdf?auto=format&fit=crop&w=1600&q=80',
    'hero-product': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572447_sd.jpg'
  };

  function setImageForKey(key, url) {
    const el = document.querySelector(`[data-image-key="${key}"]`);
    if (!el || !url) return;
    if (el.tagName === 'IMG') {
      el.src = url;
      el.alt = el.alt || key.replace('-', ' ');
    } else if (key === 'hero-bg') {
      el.classList.add('hero__bg--imaged');
      el.style.setProperty('--hero-bg-image', `url('${url}')`);
    } else {
      el.style.backgroundImage = `url('${url}')`;
      el.style.backgroundSize = 'cover';
      el.style.backgroundPosition = 'center';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    Object.keys(HOME_IMAGES).forEach(key => setImageForKey(key, HOME_IMAGES[key]));
    // expose for runtime updates
    window.HOME_IMAGES = HOME_IMAGES;
    window.setHomeImage = (key, url) => { HOME_IMAGES[key] = url; setImageForKey(key, url); };
  });
})();
