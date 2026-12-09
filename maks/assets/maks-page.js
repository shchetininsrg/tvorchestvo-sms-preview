(function () {
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const favDot = document.getElementById('nav-fav-dot');
  let selectedLabel = '';

  document.getElementById('ribbon-close')?.addEventListener('click', () => {
    document.body.classList.add('ribbon-closed');
  });

  document.querySelectorAll('[data-zoom]').forEach(btn => {
    btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.img;
      lbCap.textContent = btn.dataset.cap;
      lb.classList.add('is-open');
    });
  });
  document.getElementById('lb-close')?.addEventListener('click', () => lb.classList.remove('is-open'));
  lb?.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('is-open'); });

  function selectCard(card, label) {
    document.querySelectorAll('.mk-fcard').forEach(c => c.classList.remove('is-selected'));
    document.querySelectorAll('[data-pick-btn]').forEach(b => {
      b.innerHTML = '<span class="mk-pill-dot"></span><span>Узнать цену</span>';
      b.classList.remove('mk-pill--red');
      b.classList.add('mk-pill--bordo');
    });
    card.classList.add('is-selected');
    const pill = card.querySelector('[data-pick-btn]');
    if (pill) {
      pill.innerHTML = '<span class="mk-pill-dot"></span><span>Выбрана ✓</span>';
      pill.classList.remove('mk-pill--bordo');
      pill.classList.add('mk-pill--red');
    }
    selectedLabel = label;
    document.getElementById('picked-lot-text').textContent = 'Выбрана: ' + selectedLabel;
    document.getElementById('picked-lot').classList.add('is-visible');
    favDot?.classList.add('is-on');
    document.getElementById('calc-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('[data-pick]').forEach(el => {
    el.addEventListener('click', () => {
      const card = el.closest('.mk-fcard');
      if (card) selectCard(card, el.dataset.label);
    });
  });

  document.getElementById('picked-clear')?.addEventListener('click', () => {
    selectedLabel = '';
    document.getElementById('picked-lot').classList.remove('is-visible');
    favDot?.classList.remove('is-on');
    document.querySelectorAll('.mk-fcard').forEach(c => c.classList.remove('is-selected'));
    document.querySelectorAll('[data-pick-btn]').forEach(b => {
      b.innerHTML = '<span class="mk-pill-dot"></span><span>Узнать цену</span>';
      b.classList.remove('mk-pill--red');
      b.classList.add('mk-pill--bordo');
    });
  });

  const chkPolicy = document.getElementById('chk-policy');
  const submitBtn = document.getElementById('lead-submit');
  function syncSubmitState() {
    if (!submitBtn || !chkPolicy) return;
    if (chkPolicy.checked) {
      submitBtn.classList.remove('mk-pill--disabled');
      submitBtn.classList.add('mk-pill--red');
      submitBtn.disabled = false;
    } else {
      submitBtn.classList.remove('mk-pill--red');
      submitBtn.classList.add('mk-pill--disabled');
      submitBtn.disabled = true;
    }
  }
  chkPolicy?.addEventListener('change', syncSubmitState);
  syncSubmitState();

  const form = document.getElementById('lead-form');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    if (chkPolicy && !chkPolicy.checked) return;
    const phoneEl = document.getElementById('f-phone');
    const nameEl = document.getElementById('f-name');
    if (String(phoneEl.value || '').replace(/\D+/g, '').length < 10) {
      phoneEl.focus();
      phoneEl.style.borderBottomColor = '#FF0B17';
      return;
    }
    form.style.display = 'none';
    const sum = document.getElementById('success-summary');
    sum.textContent = (nameEl.value ? nameEl.value + ', менеджер ' : 'Менеджер ') +
      'подготовит актуальный расчёт' + (selectedLabel ? ' по квартире ' + selectedLabel : ' по вашим 3 квартирам') +
      ' и свяжется с вами по номеру ' + phoneEl.value + '.';
    document.getElementById('form-success').classList.add('is-visible');
  });

  document.getElementById('optout-link')?.addEventListener('click', e => {
    e.preventDefault();
    e.target.textContent = 'Спасибо, отметили — больше не побеспокоим';
  });
})();
