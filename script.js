/* ============================================================
   HTML Forms Educational Website - JavaScript
   ============================================================ */

/* ── Navigation ── */
function initNavbar() {
  const navbar  = document.querySelector('.navbar');
  const toggle  = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-links');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateProgress();
  });

  // Hamburger toggle
  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      navList.classList.toggle('open');
    });
    // Close on link click
    navList.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navList.classList.remove('open'));
    });
  }

  // Active link highlighting
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── Reading Progress Bar ── */
function updateProgress() {
  const bar = document.querySelector('.page-progress');
  if (!bar) return;
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? scrollTop / docHeight : 0;
  bar.style.transform = `scaleX(${progress})`;
}

/* ── Code Copy Buttons ── */
function initCodeCopy() {
  document.querySelectorAll('.code-copy').forEach(btn => {
    btn.addEventListener('click', function () {
      const pre = this.closest('.code-block').querySelector('pre');
      const text = pre ? pre.innerText : '';
      navigator.clipboard.writeText(text).then(() => {
        const orig = this.textContent;
        this.textContent = '✓ تم النسخ';
        this.style.color = 'var(--accent-teal)';
        this.style.borderColor = 'var(--accent-teal)';
        setTimeout(() => {
          this.textContent = orig;
          this.style.color = '';
          this.style.borderColor = '';
        }, 2000);
      });
    });
  });
}

/* ── Demo Tabs ── */
function initDemoTabs() {
  document.querySelectorAll('.demo-container').forEach(container => {
    const tabs    = container.querySelectorAll('.demo-tab');
    const panes   = container.querySelectorAll('.demo-pane');

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => { p.style.display = 'none'; });

        this.classList.add('active');
        const target = container.querySelector(`.demo-pane[data-pane="${this.dataset.tab}"]`);
        if (target) target.style.display = 'block';
      });
    });

    // Init first tab
    if (tabs.length) tabs[0].click();
  });
}

/* ── Form Validation ── */
function initFormValidation() {
  const form = document.getElementById('demoForm');
  if (!form) return;

  const rules = {
    fullName:   { required: true, minLength: 3, label: 'الاسم الكامل' },
    email:      { required: true, email: true,  label: 'البريد الإلكتروني' },
    phone:      { required: false, phone: true,  label: 'رقم الهاتف' },
    age:        { required: true, min: 1, max: 120, label: 'العمر' },
    city:       { required: true, label: 'المدينة' },
    message:    { required: true, minLength: 10, label: 'رسالة' },
  };

  function validateField(name, value) {
    const r = rules[name];
    if (!r) return '';
    if (r.required && !value.trim()) return `${r.label} مطلوب`;
    if (value && r.minLength && value.trim().length < r.minLength)
      return `${r.label} يجب أن يكون ${r.minLength} أحرف على الأقل`;
    if (value && r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return 'صيغة البريد الإلكتروني غير صحيحة';
    if (value && r.phone && !/^[\d\+\-\s\(\)]{7,15}$/.test(value))
      return 'صيغة رقم الهاتف غير صحيحة';
    if (value && r.min !== undefined && Number(value) < r.min)
      return `${r.label} يجب أن يكون أكبر من ${r.min}`;
    if (value && r.max !== undefined && Number(value) > r.max)
      return `${r.label} يجب أن يكون أقل من ${r.max}`;
    return '';
  }

  // Real-time validation
  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', function () {
      const err = validateField(this.name, this.value);
      const errEl = form.querySelector(`[data-error="${this.name}"]`);
      this.classList.toggle('error', !!err);
      this.classList.toggle('success', !err && this.value.length > 0);
      if (errEl) errEl.textContent = err;
    });
    input.addEventListener('blur', function () {
      this.dispatchEvent(new Event('input'));
    });
  });

  // Submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('.form-control').forEach(input => {
      if (!input.name) return;
      const err = validateField(input.name, input.value);
      const errEl = form.querySelector(`[data-error="${input.name}"]`);
      input.classList.toggle('error', !!err);
      input.classList.toggle('success', !err && input.value.length > 0);
      if (errEl) errEl.textContent = err;
      if (err) valid = false;
    });

    const banner = document.getElementById('successBanner');
    if (valid && banner) {
      banner.style.display = 'flex';
      banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form.reset();
      form.querySelectorAll('.form-control').forEach(f => f.classList.remove('error','success'));
      setTimeout(() => { banner.style.display = 'none'; }, 5000);
    }
  });

  // Reset
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('.form-control').forEach(f => f.classList.remove('error','success'));
      form.querySelectorAll('[data-error]').forEach(e => e.textContent = '');
      const banner = document.getElementById('successBanner');
      if (banner) banner.style.display = 'none';
    });
  }
}

/* ── Input Type Interactive Preview ── */
function initInputTypePreview() {
  document.querySelectorAll('.input-type-card').forEach(card => {
    card.addEventListener('click', function () {
      const type  = this.dataset.type;
      const panel = document.getElementById('livePreviewPanel');
      const frame = document.getElementById('previewFrame');
      const title = document.getElementById('previewTitle');
      if (!panel || !frame) return;

      const previews = {
        text:           { label: 'النص', html: `<label>الاسم:</label><input type="text" placeholder="أدخل اسمك...">` },
        password:       { label: 'كلمة المرور', html: `<label>كلمة المرور:</label><input type="password" placeholder="••••••••">` },
        email:          { label: 'البريد الإلكتروني', html: `<label>البريد:</label><input type="email" placeholder="user@example.com">` },
        number:         { label: 'الأرقام', html: `<label>العمر:</label><input type="number" min="1" max="120" placeholder="25">` },
        tel:            { label: 'رقم الهاتف', html: `<label>الهاتف:</label><input type="tel" placeholder="+20 1XX XXX XXXX">` },
        url:            { label: 'رابط URL', html: `<label>الموقع:</label><input type="url" placeholder="https://example.com">` },
        date:           { label: 'التاريخ', html: `<label>تاريخ الميلاد:</label><input type="date">` },
        time:           { label: 'الوقت', html: `<label>الوقت:</label><input type="time">` },
        'datetime-local': { label: 'التاريخ والوقت', html: `<label>الموعد:</label><input type="datetime-local">` },
        month:          { label: 'الشهر والسنة', html: `<label>الشهر:</label><input type="month">` },
        week:           { label: 'الأسبوع', html: `<label>الأسبوع:</label><input type="week">` },
        color:          { label: 'اختيار اللون', html: `<label>اللون المفضل:</label><input type="color" value="#00d4ff">` },
        range:          { label: 'شريط التمرير', html: `<label>الحجم:</label><input type="range" min="1" max="100" value="50"><br><output>50</output>` },
        file:           { label: 'رفع ملف', html: `<label>اختر ملفاً:</label><input type="file">` },
        checkbox:       { label: 'مربعات الاختيار', html: `<label><input type="checkbox" checked> أوافق على الشروط</label><br><label><input type="checkbox"> اشتراك في النشرة</label>` },
        radio:          { label: 'أزرار الاختيار الفردي', html: `<label><input type="radio" name="lang" checked> Python</label><br><label><input type="radio" name="lang"> JavaScript</label><br><label><input type="radio" name="lang"> Java</label>` },
        submit:         { label: 'زر الإرسال', html: `<input type="submit" value="إرسال النموذج">` },
        reset:          { label: 'زر الإعادة', html: `<input type="text" placeholder="سيُمسح عند الضغط"><br><input type="reset" value="إعادة تعيين">` },
        button:         { label: 'زر مخصص', html: `<input type="button" value="اضغط هنا!" onclick="alert('تم الضغط!')">` },
        hidden:         { label: 'حقل مخفي', html: `<input type="hidden" name="token" value="abc123"><p style="font-family:Arial;font-size:13px;color:#555">حقل مخفي لا يظهر للمستخدم<br>القيمة: <code>abc123</code> تُرسل مع النموذج</p>` },
        image:          { label: 'صورة كزر', html: `<input type="image" src="https://via.placeholder.com/100x35/0099cc/ffffff?text=Submit" alt="إرسال">` },
        search:         { label: 'مربع البحث', html: `<label>بحث:</label><input type="search" placeholder="ابحث هنا...">` },
      };

      const info = previews[type] || { label: type, html: `<input type="${type}">` };
      title.textContent = `نوع الإدخال: ${type}`;
      frame.innerHTML = info.html;

      // Range live update
      if (type === 'range') {
        const rangeEl = frame.querySelector('input[type="range"]');
        const outEl   = frame.querySelector('output');
        if (rangeEl && outEl) {
          rangeEl.addEventListener('input', () => { outEl.textContent = rangeEl.value; });
        }
      }

      panel.style.display = 'block';
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });

      document.querySelectorAll('.input-type-card').forEach(c => c.style.borderColor = '');
      this.style.borderColor = 'var(--accent-cyan)';
    });
  });
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.card, .element-block, .flow-step, .method-card, .input-type-card').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

/* ── Smooth Anchor Links ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });
}

/* ── Data Flow Animation ── */
function initFlowAnimation() {
  const steps = document.querySelectorAll('.flow-step');
  if (!steps.length) return;

  steps.forEach((step, i) => {
    step.style.animationDelay = `${i * 0.12}s`;
  });
}

/* ── Live Encoded URL preview ── */
function initMethodDemo() {
  const getForm = document.getElementById('getMethodDemo');
  if (!getForm) return;

  const fields = getForm.querySelectorAll('input[data-field], select[data-field]');
  const output = document.getElementById('encodedUrl');

  function buildUrl() {
    const base = 'https://example.com/search';
    const params = [];
    fields.forEach(f => {
      if (f.value) params.push(`${f.dataset.field}=${encodeURIComponent(f.value)}`);
    });
    output.textContent = params.length ? `${base}?${params.join('&')}` : base;
  }

  fields.forEach(f => f.addEventListener('input', buildUrl));
  buildUrl();
}

/* ── Counter Animation ── */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count || el.textContent);
    const suffix = el.dataset.suffix || '';
    let current  = 0;
    const step   = Math.ceil(target / 40);
    const timer  = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 40);
  });
}

/* ── Init All ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCodeCopy();
  initDemoTabs();
  initFormValidation();
  initInputTypePreview();
  initScrollReveal();
  initSmoothScroll();
  initFlowAnimation();
  initMethodDemo();

  // Counter on stats visibility
  const statsSection = document.querySelector('.stats-row');
  if (statsSection) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(statsSection);
  }

  // Progress bar injection
  if (!document.querySelector('.page-progress')) {
    const bar = document.createElement('div');
    bar.className = 'page-progress';
    document.body.prepend(bar);
  }
});