import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';

export function useSiteEffects() {
  const { pathname, hash } = useLocation();

  // Initialize AOS, smooth scroll engine, parallax, and 3D tilt on route change
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    // 1. AOS Init
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
    });
    setTimeout(() => AOS.refreshHard(), 100);

    // 2. Scroll Progress Bar
    let bar = document.querySelector('.scroll-progress-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress-bar';
      document.body.prepend(bar);
    }

    const updateScrollProgress = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        bar.style.width = '0%';
        return;
      }
      const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
      bar.style.width = pct.toFixed(2) + '%';
    };

    // 3. Header .scrolled & .scroll-top visibility
    const toggleScrolled = () => {
      const header = document.querySelector('#header');
      if (!header) return;
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (scrollY > 30) {
        document.body.classList.add('scrolled');
      } else {
        document.body.classList.remove('scrolled');
      }
    };

    const toggleScrollTop = () => {
      const scrollTopBtn = document.querySelector('.scroll-top');
      if (!scrollTopBtn) return;
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (scrollY > 100) {
        scrollTopBtn.classList.add('active');
      } else {
        scrollTopBtn.classList.remove('active');
      }
    };

    // 4. Parallax Engine
    const heroSection = document.querySelector('#hero');
    const heroBg = document.querySelector('.hero-parallax-bg');
    const heroContent = document.querySelector('.hero-parallax-content');
    const ambientOrbs = document.querySelectorAll('.hero-ambient-orb, .section-ambient-orb');
    const watermarkTitles = document.querySelectorAll('.section-title span');
    const aboutSection = document.querySelector('#about');
    const aboutImg = document.querySelector('.about-img-frame img');
    const aboutBadge = document.querySelector('.about-floating-badge');
    const subpageBanners = document.querySelectorAll(
      '.hero-recruiter, .hero-jobs, .hero-privacy, .hero-deletion'
    );

    const updateParallax = () => {
      if (prefersReducedMotion) return;

      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const viewportHeight = window.innerHeight;

      if (heroSection) {
        const heroRect = heroSection.getBoundingClientRect();
        if (heroRect.bottom > 0 && heroRect.top < viewportHeight) {
          if (heroBg) {
            const bgOffset = scrollY * 0.38;
            heroBg.style.transform = `translate3d(0, ${bgOffset.toFixed(1)}px, 0) scale(1.05)`;
          }
          if (heroContent) {
            const contentOffset = scrollY * 0.16;
            const heroHeight = heroRect.height || 700;
            const opacity = Math.max(0, 1 - scrollY / (heroHeight * 0.85));
            heroContent.style.transform = `translate3d(0, ${contentOffset.toFixed(1)}px, 0)`;
            heroContent.style.opacity = opacity.toFixed(2);
          }
        }
      }

      ambientOrbs.forEach((orb) => {
        const parentSection = orb.closest('section') || orb.parentElement;
        if (parentSection) {
          const rect = parentSection.getBoundingClientRect();
          if (rect.bottom > -100 && rect.top < viewportHeight + 100) {
            const speed = parseFloat(orb.getAttribute('data-parallax-speed')) || 0.15;
            const relativeCenter = rect.top + rect.height / 2 - viewportHeight / 2;
            const yOffset = relativeCenter * speed;
            orb.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
          }
        }
      });

      watermarkTitles.forEach((span) => {
        const section = span.closest('section');
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < viewportHeight) {
            const progress =
              (viewportHeight / 2 - (rect.top + rect.height / 2)) / (viewportHeight / 2);
            const xOffset = progress * 32;
            span.style.transform = `translate3d(${xOffset.toFixed(1)}px, 0, 0)`;
          }
        }
      });

      if (aboutSection) {
        const aboutRect = aboutSection.getBoundingClientRect();
        if (aboutRect.bottom > 0 && aboutRect.top < viewportHeight) {
          const progress =
            (viewportHeight / 2 - (aboutRect.top + aboutRect.height / 2)) / (viewportHeight / 2);
          if (aboutImg) {
            const imgOffset = progress * 24;
            aboutImg.style.transform = `translate3d(0, ${imgOffset.toFixed(1)}px, 0) scale(1.06)`;
          }
          if (aboutBadge) {
            const badgeOffset = progress * -28;
            aboutBadge.style.transform = `translate3d(0, ${badgeOffset.toFixed(1)}px, 0)`;
          }
        }
      }

      subpageBanners.forEach((banner) => {
        const rect = banner.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < viewportHeight) {
          const offset = scrollY * 0.35;
          banner.style.backgroundPositionY = `calc(50% + ${offset.toFixed(1)}px)`;
        }
      });
    };

    // 5. Ultra-Smooth Momentum Scrolling Engine
    let targetScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    let currentScrollY = targetScrollY;
    let isScrolling = false;
    let scrollRafId = null;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const smoothScrollStep = () => {
      if (!isScrolling) return;

      const ease = 0.082;
      currentScrollY += (targetScrollY - currentScrollY) * ease;

      if (Math.abs(targetScrollY - currentScrollY) < 0.45) {
        currentScrollY = targetScrollY;
        window.scrollTo(0, currentScrollY);
        isScrolling = false;
        updateScrollProgress();
        updateParallax();
        toggleScrolled();
        toggleScrollTop();
        return;
      }

      window.scrollTo(0, currentScrollY);
      updateScrollProgress();
      updateParallax();
      toggleScrolled();
      toggleScrollTop();

      scrollRafId = requestAnimationFrame(smoothScrollStep);
    };

    const startSmoothScroll = () => {
      if (!isScrolling) {
        isScrolling = true;
        scrollRafId = requestAnimationFrame(smoothScrollStep);
      }
    };

    window.smoothScrollTo = (destY) => {
      const maxScroll = getMaxScroll();
      targetScrollY = Math.max(0, Math.min(maxScroll, destY));
      startSmoothScroll();
    };

    const handleWheel = (e) => {
      let el = e.target;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
          return;
        }
        el = el.parentElement;
      }

      e.preventDefault();

      const maxScroll = getMaxScroll();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      targetScrollY = Math.max(0, Math.min(maxScroll, targetScrollY + delta * 1.08));
      startSmoothScroll();
    };

    const handleScroll = () => {
      if (!isScrolling) {
        currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        targetScrollY = currentScrollY;
        updateScrollProgress();
        updateParallax();
        toggleScrolled();
        toggleScrollTop();
      }
    };

    const handleKeydown = (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (
        activeTag === 'input' ||
        activeTag === 'textarea' ||
        activeTag === 'select' ||
        (document.activeElement && document.activeElement.isContentEditable)
      ) {
        return;
      }

      let delta = 0;
      const maxScroll = getMaxScroll();

      if (e.key === 'ArrowDown') delta = 90;
      else if (e.key === 'ArrowUp') delta = -90;
      else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey))
        delta = window.innerHeight * 0.75;
      else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey))
        delta = -window.innerHeight * 0.75;
      else if (e.key === 'Home') delta = -targetScrollY;
      else if (e.key === 'End') delta = maxScroll - targetScrollY;

      if (delta !== 0) {
        e.preventDefault();
        targetScrollY = Math.max(0, Math.min(maxScroll, targetScrollY + delta));
        startSmoothScroll();
      }
    };

    if (!isTouchDevice && !prefersReducedMotion) {
      window.addEventListener('wheel', handleWheel, { passive: false });
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('keydown', handleKeydown);
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // 6. Hero Magnetic Mouse Parallax (Desktop)
    let heroMouseRaf = null;
    const cleanups = [];

    if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches && heroSection) {
      const badge = heroSection.querySelector('.hero-badge');
      const title = heroSection.querySelector('h2');
      const orbs = heroSection.querySelectorAll('.hero-ambient-orb');
      let mouseX = 0;
      let mouseY = 0;
      let curX = 0;
      let curY = 0;

      const onHeroMove = (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onHeroLeave = () => {
        mouseX = 0;
        mouseY = 0;
      };

      heroSection.addEventListener('mousemove', onHeroMove);
      heroSection.addEventListener('mouseleave', onHeroLeave);
      cleanups.push(() => {
        heroSection.removeEventListener('mousemove', onHeroMove);
        heroSection.removeEventListener('mouseleave', onHeroLeave);
      });

      const animateHeroMouse = () => {
        curX += (mouseX - curX) * 0.08;
        curY += (mouseY - curY) * 0.08;

        if (badge) {
          badge.style.transform = `translate3d(${(curX * 10).toFixed(2)}px, ${(curY * 8).toFixed(2)}px, 0)`;
        }
        if (title) {
          title.style.transform = `translate3d(${(curX * 5).toFixed(2)}px, ${(curY * 4).toFixed(2)}px, 0)`;
        }
        orbs.forEach((orb, i) => {
          const factor = i === 0 ? -18 : -12;
          orb.style.marginLeft = `${(curX * factor).toFixed(2)}px`;
          orb.style.marginTop = `${(curY * factor).toFixed(2)}px`;
        });

        heroMouseRaf = requestAnimationFrame(animateHeroMouse);
      };
      heroMouseRaf = requestAnimationFrame(animateHeroMouse);
    }

    // 7. 3D Interactive Card Tilt Physics
    if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const tiltTargets = document.querySelectorAll(
        '.capability-card, .service-item, .hero-stat-card, .info-item, .map-card, .wizard-card, .about-feature-box'
      );

      tiltTargets.forEach((card) => {
        card.classList.add('tilt-card');
        let rafId = null;

        const onMove = (e) => {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const normX = (x / rect.width - 0.5) * 2;
            const normY = (y / rect.height - 0.5) * 2;
            const maxTilt = 7;
            const rotX = -normY * maxTilt;
            const rotY = normX * maxTilt;

            card.style.setProperty('--mouse-x', `${x.toFixed(0)}px`);
            card.style.setProperty('--mouse-y', `${y.toFixed(0)}px`);
            card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px) translateZ(8px)`;
          });
        };

        const onLeave = () => {
          if (rafId) cancelAnimationFrame(rafId);
          card.style.transform =
            'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) translateZ(0)';
          card.style.setProperty('--mouse-x', '-999px');
          card.style.setProperty('--mouse-y', '-999px');
        };

        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          if (rafId) cancelAnimationFrame(rafId);
          card.removeEventListener('mousemove', onMove);
          card.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    // Initial run
    toggleScrolled();
    toggleScrollTop();
    updateScrollProgress();
    updateParallax();

    // 8. Scroll to hash or top on navigation
    if (hash) {
      setTimeout(() => {
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          const headerOffset = 72;
          const destY =
            targetEl.getBoundingClientRect().top +
            (window.pageYOffset || document.documentElement.scrollTop) -
            headerOffset;
          if (!isTouchDevice && !prefersReducedMotion && window.smoothScrollTo) {
            window.smoothScrollTo(destY);
          } else {
            window.scrollTo({ top: destY, behavior: 'smooth' });
          }
        }
      }, 120);
    } else {
      window.scrollTo(0, 0);
      currentScrollY = 0;
      targetScrollY = 0;
      updateScrollProgress();
    }

    return () => {
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      if (heroMouseRaf) cancelAnimationFrame(heroMouseRaf);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeydown);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname, hash]);
}
