const TOTAL_PAGES = 5;

const PAGE_TITLES = {
  1: 'Page 1 of 5 • Welcome',
  2: 'Page 2 of 5 • Rituals',
  3: 'Page 3 of 5 • Reception',
  4: 'Page 4 of 5 • Wedding',
  5: 'Page 5 of 5 • Well-Wishers',
};

const MOBILE_LABELS = {
  1: '1. Welcome',
  2: '2. Rituals',
  3: '3. Reception',
  4: '4. Wedding',
  5: '5. Well-Wishers',
};

let currentPage = 1;
let toastTimeoutId = null;

const WEDDING_DATE_ISO = '2027-02-11T19:00:00+05:30';
let countdownIntervalId = null;

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove('hidden');

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }
  toastTimeoutId = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}

function updateMobileNav(pageNumber) {
  currentPage = pageNumber;

  const label = document.getElementById('mobileNavLabel');
  const dotsWrap = document.getElementById('mobileNavDots');
  const prevBtn = document.getElementById('mobilePrevBtn');
  const nextBtn = document.getElementById('mobileNextBtn');

  if (label) {
    label.textContent = MOBILE_LABELS[pageNumber] || `Page ${pageNumber}`;
  }

  if (dotsWrap) {
    dotsWrap.dataset.page = String(pageNumber);
    dotsWrap.querySelectorAll('.mobile-dot').forEach((dot) => {
      const isCurrent = Number(dot.dataset.dotPage) === pageNumber;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-current', isCurrent ? 'true' : 'false');
    });
  }

  if (prevBtn) prevBtn.disabled = pageNumber <= 1;
  if (nextBtn) nextBtn.disabled = pageNumber >= TOTAL_PAGES;
}

function stepPage(delta) {
  goToPage(currentPage + delta);
}

function goToPage(pageNumber) {
  const targetPage = Math.min(Math.max(Number(pageNumber) || 1, 1), TOTAL_PAGES);
  const sections = document.querySelectorAll('.page-section');
  const pills = document.querySelectorAll('.nav-pill');
  const indicator = document.getElementById('pageIndicatorText');

  sections.forEach((section) => {
    section.classList.remove('active', 'visible');
  });

  const target = document.getElementById(`page-${targetPage}`);
  if (target) {
    target.classList.add('active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.classList.add('visible');
      });
    });
  }

  pills.forEach((pill) => {
    const isCurrent = Number(pill.dataset.navPage) === targetPage;
    pill.classList.toggle('active-pill', isCurrent);
    pill.setAttribute('aria-current', isCurrent ? 'page' : 'false');
  });

  if (indicator && PAGE_TITLES[targetPage]) {
    indicator.textContent = PAGE_TITLES[targetPage];
  }

  updateMobileNav(targetPage);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function highlightResidence() {
  const card = document.getElementById('ourResidenceCard');
  if (!card) return;

  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.remove('residence-highlight');
  void card.offsetWidth;
  card.classList.add('residence-highlight');
}

function sendBlessings() {
  showToast('Thank you for your warm blessings for Harsh & Jaimini!');
}

function updateWeddingCountdown() {
  const wrap = document.getElementById('weddingCountdown');
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMinutes');
  const secsEl = document.getElementById('cdSeconds');
  const statusEl = document.getElementById('cdStatus');

  if (!wrap || !daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetMs = Date.parse(WEDDING_DATE_ISO);
  if (Number.isNaN(targetMs)) return;

  const diffMs = targetMs - Date.now();

  if (diffMs <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minsEl.textContent = '00';
    secsEl.textContent = '00';
    if (statusEl) statusEl.textContent = 'The sacred celebration has begun!';
    return;
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minsEl.textContent = String(minutes).padStart(2, '0');
  secsEl.textContent = String(seconds).padStart(2, '0');
  if (statusEl) statusEl.textContent = '';
}

function initWeddingCountdown() {
  updateWeddingCountdown();
  if (countdownIntervalId) clearInterval(countdownIntervalId);
  countdownIntervalId = setInterval(updateWeddingCountdown, 1000);
}


function downloadInvitationPDF() {
  window.print();
}

function initFloatingPetals() {
  const canvas = document.getElementById('petalCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const colors = ['rgba(197, 155, 39, 0.35)', 'rgba(107, 21, 26, 0.18)', 'rgba(232, 213, 158, 0.45)'];
  const petals = Array.from({ length: 18 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 3 + Math.random() * 4,
    speedY: 0.35 + Math.random() * 0.55,
    speedX: -0.25 + Math.random() * 0.5,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.2;
      p.angle += p.spin;

      if (p.y > height + 12) {
        p.y = -12;
        p.x = Math.random() * width;
      }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }

  draw();
}

window.goToPage = goToPage;
window.stepPage = stepPage;


document.addEventListener('DOMContentLoaded', () => {
  initFloatingPetals();
  updateMobileNav(1);
  initWeddingCountdown();
});
