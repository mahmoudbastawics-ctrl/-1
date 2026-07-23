/* Gallery (masonry + lightbox), Project modal, Certificates, Awards */
(function () {
  /* ---------------- Data ---------------- */
  const projects = [
    {
      img: 'assets/images/projects/1.jpeg',
      type: 'تصميم داخلي',
      title: 'فيلا سكنية فاخرة',
      location: 'القاهرة، جمهورية مصر العربية ',
      desc: 'تصميم وتنفيذ ديكور داخلي كامل لفيلا سكنية بمساحة 900 م²، يجمع بين الطابع الكلاسيكي الحديث ورفاهية التفاصيل، مع إشراف مباشر على جميع مراحل التشطيب.'
    },
    {
      img: 'assets/images/projects/2.jpeg',
      type: 'تنظيم معارض',
      title: 'قاعة معارض دولية',
      location: 'الجبيل ، المملكة العربية السعودية   ',
      desc: 'إدارة وتنظيم فعالية معرض تجاري دولي استقبل أكثر من 120 عارضًا، شملت التخطيط اللوجستي، التسويق، وإدارة العلاقات مع الجهات الراعية.'
    },
    {
      img: 'assets/images/gallery/3.jpg',
      type: 'إدارة تنفيذية',
      title: 'مقر إداري مؤسسي',
      location: 'القاهرة، جمهورية مصر العربية',
      desc: 'قيادة عملية إعادة هيكلة الإدارة التنفيذية وتطوير مقر الشركة الرئيسي بما يعكس هوية المؤسسة ويحسن كفاءة سير العمل.'
    },
    {
      img: 'assets/images/gallery/4.jpg',
      type: 'تصميم داخلي',
      title: 'جناح فندقي فاخر',
      location: ' مرسي علم  ، جمهورية مصر العربية     ',
      desc: 'تصميم أجنحة فندقية راقية بمعايير الضيافة العالمية، مع التركيز على الإضاءة والمواد الفاخرة وتجربة نزيل متكاملة.'
    },
    {
      img: 'assets/images/gallery/2b1d2b2b-8d87-4155-b5c4-e792d33c4625.jpg',
      type: 'تطوير أعمال',
      title: 'متجر تجزئة رئيسي',
      location: 'الدمام ، المملكة العربية السعودية ',
      desc: 'تطوير استراتيجية توسع لمتجر تجزئة رئيسي شملت دراسة السوق، تصميم الهوية المكانية، وخطة الإطلاق التجاري.'
    }
  ];





const certificates = (function () {
  const list = [
    {
      id: 1,
      img: "",
      name: "شهادة التسويق الرقمي واستراتيجيات النمو",
      issuer: "",
      year: 2017,
      type: "تسويق"
    },
    {
      id: 2,
      img: "",
      name: "شهادة إدارة التسويق والمبيعات",
      issuer: "",
      year: 2018,
      type: "تسويق"
    },
    {
      id: 3,
      img: "",
      name: "شهادة إدارة العلامات التجارية وبناء الهوية",
      issuer: "",
      year: 2019,
      type: "تسويق"
    },
    {
      id: 4,
      img: "",
      name: "شهادة التصميم الداخلي",
      issuer: "",
      year: 2018,
      type: "تصميم"
    },
    {
      id: 5,
      img: "",
      name: "شهادة تصميم وتنفيذ التشطيبات الداخلية",
      issuer: "",
      year: 2019,
      type: "تصميم"
    },
    {
      id: 6,
      img: "",
      name: "شهادة العمارة الداخلية وتنسيق الفراغات",
      issuer: "",
      year: 2020,
      type: "تصميم"
    },
    {
      id: 7,
      img: "",
      name: "شهادة التخطيط الاستراتيجي وإدارة الأداء",
      issuer: "",
      year: 2020,
      type: "إدارة"
    },
    {
      id: 8,
      img: "",
      name: "شهادة القيادة والإدارة التنفيذية",
      issuer: "",
      year: 2021,
      type: "إدارة"
    },
    {
      id: 9,
      img: "",
      name: "شهادة إدارة المشاريع الاحترافية",
      issuer: "",
      year: 2022,
      type: "إدارة"
    },
    {
      id: 10,
      img: "",
      name: "شهادة القيادة المؤسسية",
      issuer: "",
      year: 2021,
      type: "قيادة"
    },
    {
      id: 11,
      img: "",
      name: "شهادة القيادة التنفيذية وإدارة التغيير",
      issuer: "",
      year: 2022,
      type: "قيادة"
    },
    {
      id: 12,
      img: "",
      name: "شهادة القيادة الفعالة وبناء فرق العمل",
      issuer: "",
      year: 2023,
      type: "قيادة"
    },
    {
      id: 13,
      img: "",
      name: "شهادة تخطيط وإدارة المشاريع",
      issuer: "",
      year: 2022,
      type: "مشاريع"
    },
    {
      id: 14,
      img: "",
      name: "شهادة إدارة المشاريع الاستراتيجية",
      issuer: "",
      year: 2023,
      type: "مشاريع"
    },
    {
      id: 15,
      img: "",
      name: "شهادة إدارة المخاطر في المشاريع",
      issuer: "",
      year: 2023,
      type: "مشاريع"
    }
  ];

  return list;
})();

  



  const awards = [
    { title: 'درع التميز الإداري', org: 'الغرفة التجارية — الرياض' },
    { title: 'جائزة أفضل معرض تنظيمي', org: 'اتحاد منظمي المعارض' },
    { title: 'درع التقدير للشراكة الاستراتيجية', org: 'مؤسسة عبدالله القحطاني' },
    { title: 'جائزة الابتكار في التصميم الداخلي', org: 'جمعية المصممين المحترفين' },
    { title: 'درع الريادة في التسويق', org: 'مجموعة ترافكو العالمية' },
    { title: 'شهادة تقدير لعقد من الإنجاز', org: 'مؤسسة العنود الدولية' }
  ];

  /* ---------------- Masonry Gallery ---------------- */
  const masonryEl = document.getElementById('masonryGallery');
  const galleryImages = [];
  if (masonryEl) {
    for (let i = 1; i <= 10; i++) {
      const src = `assets/images/gallery/gallery-${String(i).padStart(2, '0')}.PNG`;
      galleryImages.push(src);
      const item = document.createElement('div');
      item.className = 'masonry__item reveal-up';
      item.innerHTML = `<img src="${src}" alt="لقطة من أعمال عبدالناصر بسطاوي رقم ${i}" loading="lazy">`;
      item.addEventListener('click', () => openLightbox(i - 1));
      masonryEl.appendChild(item);
    }
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  let currentImgIndex = 0;

  function openLightbox(index) {
    currentImgIndex = index;
    lightboxImg.src = galleryImages[currentImgIndex];
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  function showImg(delta) {
    currentImgIndex = (currentImgIndex + delta + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImgIndex];
  }
  document.getElementById('lightboxPrev')?.addEventListener('click', () => showImg(-1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => showImg(1));
  lightbox?.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeLightbox));

  /* ---------------- Project modal ---------------- */
  const projectModal = document.getElementById('projectModal');
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.getAttribute('data-project'), 10);
      const p = projects[idx];
      if (!p) return;
      document.getElementById('projectModalImg').src = p.img;
      document.getElementById('projectModalImg').alt = p.title;
      document.getElementById('projectModalType').textContent = p.type;
      document.getElementById('projectModalTitle').textContent = p.title;
      document.getElementById('projectModalLocation').textContent = p.location;
      document.getElementById('projectModalDesc').textContent = p.desc;
      openModal(projectModal);
    });
  });

  function openModal(modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.querySelectorAll('[data-close]').forEach((el) =>
      el.addEventListener('click', () => closeModal(modal))
    );
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.is-open').forEach((m) => closeModal(m));
      if (lightbox?.classList.contains('is-open')) closeLightbox();
    }
  });

  /* ---------------- Certificates ---------------- */
  const certGrid = document.getElementById('certificatesGrid');
  const certEmpty = document.getElementById('certEmpty');
  const certModal = document.getElementById('certModal');

  function certIcon() {
    return `<svg viewBox="0 0 24 24"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.6l-4.8 2.3.9-5.4-3.9-3.8 5.4-.8z"/><circle cx="12" cy="19" r="2"/></svg>`;
  }

  function renderCertificates(list) {
    certGrid.innerHTML = '';
    if (!list.length) {
      certEmpty.hidden = false;
      return;
    }
    certEmpty.hidden = true;
    list.forEach((c) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'cert-card reveal-up is-visible';
      card.innerHTML = `
        <div class="cert-card__icon">${certIcon()}</div>
        <div class="cert-card__name">${c.name}</div>
        <div class="cert-card__issuer">${c.issuer}</div>
        <span class="cert-card__year">${c.year}</span>
      `;
      card.addEventListener('click', () => {
        document.getElementById('certModalImg').src = c.img;
        document.getElementById('certModalImg').alt = c.name;
        document.getElementById('certModalTitle').textContent = c.name;
        document.getElementById('certModalIssuer').textContent = c.issuer;
        document.getElementById('certModalYear').textContent = c.year;
        openModal(certModal);
      });
      certGrid.appendChild(card);
    });
  }
  renderCertificates(certificates);

  const certSearch = document.getElementById('certSearch');
  const certFilters = document.getElementById('certFilters');
  let activeFilter = 'الكل';

  function applyFilters() {
    const q = (certSearch?.value || '').trim();
    const filtered = certificates.filter((c) => {
      const matchesType = activeFilter === 'الكل' || c.type === activeFilter;
      const matchesQuery = !q || c.name.includes(q) || c.issuer.includes(q);
      return matchesType && matchesQuery;
    });
    renderCertificates(filtered);
  }

  certSearch?.addEventListener('input', applyFilters);
  certFilters?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    certFilters.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    activeFilter = btn.getAttribute('data-filter');
    applyFilters();
  });

  /* ---------------- Awards ---------------- */
  const awardsGrid = document.getElementById('awardsGrid');
  if (awardsGrid) {
    awards.forEach((a, i) => {
      const card = document.createElement('div');
      card.className = 'award-card glass reveal-up';
      card.innerHTML = `
        <div class="award-card__icon">
          <svg viewBox="0 0 24 24"><path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 16.8 6.2 19.9l1.1-6.5-4.7-4.6 6.5-.9z"/></svg>
        </div>
        <h3>${a.title}</h3>
        <p>${a.org}</p>
      `;
      awardsGrid.appendChild(card);
    });
  }

  window.__reInitReveal && window.__reInitReveal();
})();
