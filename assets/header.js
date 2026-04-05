document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const drawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const menuToggle = document.querySelector('.header__menu-toggle');
  const drawerCloseBtn = document.querySelector('.mobile-drawer__close');
  const cartCount = document.querySelector('.header__cart-count');

  if (!header) return;

  // 1. Sticky + Transparent Header
  const isSticky = header.hasAttribute('data-sticky');
  const isTransparent = header.hasAttribute('data-transparent');
  const isHomepage = document.body.classList.contains('template-index');

  if (isTransparent && isHomepage) {
    header.classList.add('is-transparent');
  }

  const handleScroll = () => {
    if (window.scrollY > 10) {
      header.classList.add('is-scrolled');
      if (isTransparent && isHomepage) {
        header.classList.remove('is-transparent');
      }
    } else {
      header.classList.remove('is-scrolled');
      if (isTransparent && isHomepage) {
        header.classList.add('is-transparent');
      }
    }
  };

  if (isSticky) {
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
  }

  // 2. Mobile Drawer
  const openDrawer = () => {
    if(!drawer) return;
    drawer.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if(!drawer) return;
    drawer.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', openDrawer);
    if(drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
    if(drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  // 3. Cart Count Update
  window.addEventListener('cart:updated', (event) => {
    if (cartCount && event.detail) {
      const count = event.detail.itemCount || event.detail.item_count || 0;
      cartCount.textContent = count;
      if (count === 0) {
        cartCount.classList.add('is-hidden');
      } else {
        cartCount.classList.remove('is-hidden');
      }
    }
  });

  // 4. Sub-menu accessibility (Mobile Drawer)
  const mobileParentItems = document.querySelectorAll('.mobile-drawer__item');
  mobileParentItems.forEach(item => {
    const link = item.querySelector('.mobile-drawer__link');
    const sub = item.querySelector('.mobile-drawer__sub');
    
    if (sub && link) {
      link.addEventListener('click', (e) => {
        // Prevent default if it's meant to toggle sub-menus
        e.preventDefault(); 
        sub.classList.toggle('is-open');
      });
    }
  });
});
