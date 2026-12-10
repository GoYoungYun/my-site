/* =========================================
   오제이씨푸드 (OJ SEAFOOD) Shared Interactive JS
   - Sticky header shadow & mobile drawer
   - Scroll reveal observer
   - Shared KakaoTalk Quick Consultation modal
   - Smooth scroll for same-page #applyForm CTA
========================================= */
(function () {
  // 추후 카카오 오픈채팅 URL을 입력하면 상단 카톡 버튼 클릭 시 바로 새 창으로 열립니다.
  const KAKAO_OPENCHAT_URL = '';

  const header = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  if (hamburgerBtn && mobileMenu) {
    function setMobileMenuOpen(open) {
      mobileMenu.classList.toggle('is-open', open);
      document.body.classList.toggle('is-mobile-menu-open', open);
      hamburgerBtn.setAttribute('aria-expanded', String(open));
      hamburgerBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }

    hamburgerBtn.addEventListener('click', function () {
      const nextOpen = !mobileMenu.classList.contains('is-open');
      setMobileMenuOpen(nextOpen);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (
        mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(e.target) &&
        !hamburgerBtn.contains(e.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && mobileMenu.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    }, { passive: true });
  }

  // KakaoTalk Quick Inquiry Button & Modal
  const kakaoBtn = document.getElementById('kakaoQuickBtn');
  const kakaoModal = document.getElementById('kakaoModal');
  const kakaoCloseBtn = document.getElementById('closeKakaoModalBtn');

  function openKakaoModal() {
    if (!kakaoModal) return;
    kakaoModal.classList.add('is-open');
    kakaoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeKakaoModal() {
    if (!kakaoModal) return;
    kakaoModal.classList.remove('is-open');
    kakaoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (kakaoBtn) {
    kakaoBtn.addEventListener('click', function () {
      if (KAKAO_OPENCHAT_URL) {
        window.open(KAKAO_OPENCHAT_URL, '_blank', 'noopener,noreferrer');
      } else {
        openKakaoModal();
      }
    });
  }

  if (kakaoCloseBtn) {
    kakaoCloseBtn.addEventListener('click', closeKakaoModal);
  }

  if (kakaoModal) {
    kakaoModal.addEventListener('click', function (e) {
      if (e.target === kakaoModal) closeKakaoModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && kakaoModal && kakaoModal.classList.contains('is-open')) {
      closeKakaoModal();
    }
  });

  // Floating CTA smooth-scroll if already on partners.html
  const floatingMainBtn = document.getElementById('floatingMainCtaBtn');
  if (floatingMainBtn) {
    floatingMainBtn.addEventListener('click', function (e) {
      const formTarget = document.getElementById('applyForm');
      if (formTarget) {
        e.preventDefault();
        formTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const firstInput = formTarget.querySelector('input');
        if (firstInput) setTimeout(function () { firstInput.focus(); }, 500);
      }
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
