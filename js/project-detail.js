// ===== Project Detail Interactive Features =====
import { getCurrentLang, translations } from './i18n.js';

export function initProjectDetailTabs() {
  initEkycRagPlayground();
  // 1. Hero Horizon Tab Switcher
  const heroTabs = document.querySelectorAll('#bbcaHeroTabs .horizon-tab');
  const heroImg = document.getElementById('bbcaHeroChartImg');
  const heroMetric = document.getElementById('bbcaHeroMetric');

  if (heroTabs.length > 0 && heroImg) {
    heroTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        heroTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const hybrid = tab.getAttribute('data-hybrid') || '1.53%';
        const baseline = tab.getAttribute('data-baseline') || '2.10%';

        heroImg.style.opacity = '0.3';
        setTimeout(() => {
          heroImg.src = newSrc;
          heroImg.style.opacity = '1';
        }, 120);

        if (heroMetric) {
          heroMetric.innerHTML = `
            <span style="color: #2D6A4F;">Hybrid MAPE: <strong>${hybrid}</strong></span>
            <span style="color: #64748B;">Baseline: <strong>${baseline}</strong></span>
          `;
        }
      });
    });
  }

  // 2. Gallery Horizon Tab Switcher
  const galTabs = document.querySelectorAll('#bbcaGalleryTabs .horizon-tab');
  const galImg = document.getElementById('bbcaGalleryChartImg');

  if (galTabs.length > 0 && galImg) {
    galTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        galTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        galImg.style.opacity = '0.3';
        setTimeout(() => {
          galImg.src = newSrc;
          galImg.style.opacity = '1';
        }, 120);
      });
    });
  }

  // 3. Architecture Diagram Tab Switcher
  const archTabs = document.querySelectorAll('#bbcaArchTabs .horizon-tab');
  const archImg = document.getElementById('bbcaArchDiagramImg');
  const archCaption = document.getElementById('bbcaArchCaption');
  const archBadge = document.getElementById('bbcaArchBadge');

  if (archTabs.length > 0 && archImg) {
    archTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        archTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Architecture Diagram';
        const isHybrid = newSrc.includes('hybrid');
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        archImg.style.opacity = '0.3';
        setTimeout(() => {
          archImg.src = newSrc;
          archImg.style.opacity = '1';
        }, 120);

        if (archBadge) archBadge.textContent = badge;
        if (archCaption) {
          const key = isHybrid ? 'bbca.arch.caption_hybrid' : 'bbca.arch.caption_baseline';
          archCaption.setAttribute('data-i18n-html', key);
          archCaption.innerHTML = dict[key] || '';
        }
      });
    });
  }

  // 4. PLN Hero Tab Switcher
  const plnHeroTabs = document.querySelectorAll('#plnHeroTabs .horizon-tab');
  const plnHeroImg = document.getElementById('plnHeroChartImg');
  const plnHeroCaption = document.getElementById('plnHeroCaption');
  const plnHeroBadge = document.getElementById('plnHeroBadge');

  if (plnHeroTabs.length > 0 && plnHeroImg) {
    plnHeroTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        plnHeroTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Live Preview';
        const captionKey = tab.getAttribute('data-caption-key') || 'pln.hero.caption_dashboard';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        plnHeroImg.style.opacity = '0.3';
        setTimeout(() => {
          plnHeroImg.src = newSrc;
          plnHeroImg.style.opacity = '1';
        }, 120);

        if (plnHeroBadge) plnHeroBadge.textContent = badge;
        if (plnHeroCaption) {
          plnHeroCaption.setAttribute('data-i18n-html', captionKey);
          plnHeroCaption.innerHTML = dict[captionKey] || '';
        }
      });
    });
  }

  // 5. PLN Pipeline Showcase Tab Switcher
  const plnPipeTabs = document.querySelectorAll('#plnPipeTabs .horizon-tab');
  const plnPipeImg = document.getElementById('plnPipeImg');
  const plnPipeCaption = document.getElementById('plnPipeCaption');
  const plnPipeBadge = document.getElementById('plnPipeBadge');
  const plnPipeTags = document.getElementById('plnPipeTags');

  if (plnPipeTabs.length > 0 && plnPipeImg) {
    plnPipeTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        plnPipeTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Pipeline Step';
        const captionKey = tab.getAttribute('data-caption-key') || 'pln.pipe.cap_excel';
        const tags = tab.getAttribute('data-tags') || '';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        plnPipeImg.style.opacity = '0.3';
        setTimeout(() => {
          plnPipeImg.src = newSrc;
          plnPipeImg.style.opacity = '1';
        }, 120);

        if (plnPipeBadge) plnPipeBadge.textContent = badge;
        if (plnPipeCaption) {
          plnPipeCaption.setAttribute('data-i18n-html', captionKey);
          plnPipeCaption.innerHTML = dict[captionKey] || '';
        }
        if (plnPipeTags && tags) {
          const tagArray = tags.split(',');
          plnPipeTags.innerHTML = tagArray
            .map((t, idx) => `<span class="tag ${idx === 0 ? 'tag--accent' : ''}" style="font-size: 0.68rem; padding: 2px 8px;">${t.trim()}</span>`)
            .join('');
        }
      });
    });
  }

  // 6. INTI UMPROP Hero Tab Switcher
  const intiHeroTabs = document.querySelectorAll('#intiHeroTabs .horizon-tab');
  const intiHeroImg = document.getElementById('intiHeroImg');
  const intiHeroCaption = document.getElementById('intiHeroCaption');
  const intiHeroBadge = document.getElementById('intiHeroBadge');

  if (intiHeroTabs.length > 0 && intiHeroImg) {
    intiHeroTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        intiHeroTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Live Preview';
        const captionKey = tab.getAttribute('data-caption-key') || 'inti.hero.caption_dashboard';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        intiHeroImg.style.opacity = '0.3';
        setTimeout(() => {
          intiHeroImg.src = newSrc;
          intiHeroImg.style.opacity = '1';
        }, 120);

        if (intiHeroBadge) intiHeroBadge.textContent = badge;
        if (intiHeroCaption) {
          intiHeroCaption.setAttribute('data-i18n-html', captionKey);
          intiHeroCaption.innerHTML = dict[captionKey] || '';
        }
      });
    });
  }

  // 7. INTI UMPROP Pipeline Showcase Tab Switcher
  const intiPipeTabs = document.querySelectorAll('#intiPipeTabs .horizon-tab');
  const intiPipeImg = document.getElementById('intiPipeImg');
  const intiPipeCaption = document.getElementById('intiPipeCaption');
  const intiPipeBadge = document.getElementById('intiPipeBadge');
  const intiPipeTags = document.getElementById('intiPipeTags');

  if (intiPipeTabs.length > 0 && intiPipeImg) {
    intiPipeTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        intiPipeTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Fitur Sistem';
        const captionKey = tab.getAttribute('data-caption-key') || 'inti.pipe.cap_login';
        const tags = tab.getAttribute('data-tags') || '';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        intiPipeImg.style.opacity = '0.3';
        setTimeout(() => {
          intiPipeImg.src = newSrc;
          intiPipeImg.style.opacity = '1';
        }, 120);

        if (intiPipeBadge) intiPipeBadge.textContent = badge;
        if (intiPipeCaption) {
          intiPipeCaption.setAttribute('data-i18n-html', captionKey);
          intiPipeCaption.innerHTML = dict[captionKey] || '';
        }
        if (intiPipeTags && tags) {
          const tagArray = tags.split(',');
          intiPipeTags.innerHTML = tagArray
            .map((t, idx) => `<span class="tag ${idx === 0 ? 'tag--accent' : ''}" style="font-size: 0.68rem; padding: 2px 8px;">${t.trim()}</span>`)
            .join('');
        }
      });
    });
  }

  // 8. BBCA Stock Pipeline Showcase Tab Switcher
  const bbcaPipeTabs = document.querySelectorAll('#bbcaPipeTabs .horizon-tab');
  const bbcaPipeImg = document.getElementById('bbcaPipeImg');
  const bbcaPipeCaption = document.getElementById('bbcaPipeCaption');
  const bbcaPipeBadge = document.getElementById('bbcaPipeBadge');
  const bbcaPipeTags = document.getElementById('bbcaPipeTags');
  const bbcaPipeHorizonContainer = document.getElementById('bbcaPipeHorizonContainer');
  const bbcaPipeSubTabs = document.querySelectorAll('#bbcaPipeSubHorizonTabs .horizon-tab');
  const bbcaPipeHorizonMetric = document.getElementById('bbcaPipeHorizonMetric');

  if (bbcaPipeTabs.length > 0 && bbcaPipeImg) {
    bbcaPipeTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        bbcaPipeTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Pipeline Step';
        const captionKey = tab.getAttribute('data-caption-key') || 'bbca.pipe.cap_price';
        const tags = tab.getAttribute('data-tags') || '';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        const isHorizonTab = newSrc.includes('Actual_vs_Predicted');
        if (bbcaPipeHorizonContainer) {
          bbcaPipeHorizonContainer.style.display = isHorizonTab ? 'flex' : 'none';
        }

        bbcaPipeImg.style.opacity = '0.3';
        setTimeout(() => {
          bbcaPipeImg.src = newSrc;
          bbcaPipeImg.style.opacity = '1';
        }, 120);

        if (bbcaPipeBadge) bbcaPipeBadge.textContent = badge;
        if (bbcaPipeCaption) {
          bbcaPipeCaption.setAttribute('data-i18n-html', captionKey);
          bbcaPipeCaption.innerHTML = dict[captionKey] || '';
        }
        if (bbcaPipeTags && tags) {
          const tagArray = tags.split(',');
          bbcaPipeTags.innerHTML = tagArray
            .map((t, idx) => `<span class="tag ${idx === 0 ? 'tag--accent' : ''}" style="font-size: 0.68rem; padding: 2px 8px;">${t.trim()}</span>`)
            .join('');
        }
      });
    });
  }

  // Multi-Horizon Sub-Tabs switcher inside Tab 6
  if (bbcaPipeSubTabs.length > 0 && bbcaPipeImg) {
    bbcaPipeSubTabs.forEach((subTab) => {
      subTab.addEventListener('click', (e) => {
        e.stopPropagation();
        bbcaPipeSubTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        subTab.classList.add('horizon-tab--active');

        const subSrc = subTab.getAttribute('data-src');
        const horizon = subTab.getAttribute('data-horizon') || 'H+1';
        const hybrid = subTab.getAttribute('data-hybrid') || '1.53%';
        const baseline = subTab.getAttribute('data-baseline') || '2.10%';

        bbcaPipeImg.style.opacity = '0.3';
        setTimeout(() => {
          bbcaPipeImg.src = subSrc;
          bbcaPipeImg.style.opacity = '1';
        }, 120);

        if (bbcaPipeBadge) {
          bbcaPipeBadge.textContent = `6. Proyeksi Multi-Horizon (${horizon})`;
        }
        if (bbcaPipeHorizonMetric) {
          bbcaPipeHorizonMetric.innerHTML = `Hybrid MAPE: <strong>${hybrid}</strong> | Baseline: <strong>${baseline}</strong>`;
        }
      });
    });
  }

  // 9. eKYC Hero Tab Switcher
  const ekycHeroTabs = document.querySelectorAll('#ekycHeroTabs .horizon-tab');
  const ekycHeroImg = document.getElementById('ekycHeroImg');
  const ekycHeroCaption = document.getElementById('ekycHeroCaption');
  const ekycHeroBadge = document.getElementById('ekycHeroBadge');

  if (ekycHeroTabs.length > 0 && ekycHeroImg) {
    ekycHeroTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        ekycHeroTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Live Preview';
        const captionKey = tab.getAttribute('data-caption-key') || 'ekyc.hero.caption_admin';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        ekycHeroImg.style.opacity = '0.3';
        setTimeout(() => {
          ekycHeroImg.src = newSrc;
          ekycHeroImg.style.opacity = '1';
        }, 120);

        if (ekycHeroBadge) ekycHeroBadge.textContent = badge;
        if (ekycHeroCaption) {
          ekycHeroCaption.setAttribute('data-i18n-html', captionKey);
          ekycHeroCaption.innerHTML = dict[captionKey] || '';
        }
      });
    });
  }

  // 10. eKYC Pipeline Showcase Tab Switcher
  const ekycPipeTabs = document.querySelectorAll('#ekycPipeTabs .horizon-tab');
  const ekycPipeImg = document.getElementById('ekycPipeImg');
  const ekycPipeCaption = document.getElementById('ekycPipeCaption');
  const ekycPipeBadge = document.getElementById('ekycPipeBadge');
  const ekycPipeTags = document.getElementById('ekycPipeTags');

  if (ekycPipeTabs.length > 0 && ekycPipeImg) {
    ekycPipeTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        ekycPipeTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Pipeline Step';
        const captionKey = tab.getAttribute('data-caption-key') || 'ekyc.pipe.cap_selfie';
        const tags = tab.getAttribute('data-tags') || '';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        ekycPipeImg.style.opacity = '0.3';
        setTimeout(() => {
          ekycPipeImg.src = newSrc;
          ekycPipeImg.style.opacity = '1';
        }, 120);

        if (ekycPipeBadge) ekycPipeBadge.textContent = badge;
        if (ekycPipeCaption) {
          ekycPipeCaption.setAttribute('data-i18n-html', captionKey);
          ekycPipeCaption.innerHTML = dict[captionKey] || '';
        }
        if (ekycPipeTags && tags) {
          const tagArray = tags.split(',');
          ekycPipeTags.innerHTML = tagArray
            .map((t, idx) => `<span class="tag ${idx === 0 ? 'tag--accent' : ''}" style="font-size: 0.68rem; padding: 2px 8px;">${t.trim()}</span>`)
            .join('');
        }
      });
    });
  }

  // 11. eKYC RAG Copilot Tab Switcher
  const ekycRagTabs = document.querySelectorAll('#ekycRagTabs .horizon-tab');
  const ekycRagImg = document.getElementById('ekycRagImg');
  const ekycRagCaption = document.getElementById('ekycRagCaption');
  const ekycRagBadge = document.getElementById('ekycRagBadge');
  const ekycRagTags = document.getElementById('ekycRagTags');

  if (ekycRagTabs.length > 0 && ekycRagImg) {
    ekycRagTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        ekycRagTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'RAG Assistant';
        const captionKey = tab.getAttribute('data-caption-key') || 'ekyc.rag.cap_kb';
        const tags = tab.getAttribute('data-tags') || '';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        ekycRagImg.style.opacity = '0.3';
        setTimeout(() => {
          ekycRagImg.src = newSrc;
          ekycRagImg.style.opacity = '1';
        }, 120);

        if (ekycRagBadge) ekycRagBadge.textContent = badge;
        if (ekycRagCaption) {
          ekycRagCaption.setAttribute('data-i18n-html', captionKey);
          ekycRagCaption.innerHTML = dict[captionKey] || '';
        }
        if (ekycRagTags && tags) {
          const tagArray = tags.split(',');
          ekycRagTags.innerHTML = tagArray
            .map((t, idx) => `<span class="tag ${idx === 0 ? 'tag--accent' : ''}" style="font-size: 0.68rem; padding: 2px 8px;">${t.trim()}</span>`)
            .join('');
        }
      });
    });
  }

  // 13. ITB Healthcare Hero Tab Switcher
  const itbHeroTabs = document.querySelectorAll('#itbHeroTabs .horizon-tab');
  const itbHeroImg = document.getElementById('itbHeroImg');
  const itbHeroCaption = document.getElementById('itbHeroCaption');
  const itbHeroBadge = document.getElementById('itbHeroBadge');

  if (itbHeroTabs.length > 0 && itbHeroImg) {
    itbHeroTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        itbHeroTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Live Preview';
        const captionKey = tab.getAttribute('data-caption-key') || 'itb.hero.caption_booking';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        itbHeroImg.style.opacity = '0.3';
        setTimeout(() => {
          itbHeroImg.src = newSrc;
          itbHeroImg.style.opacity = '1';
        }, 120);

        if (itbHeroBadge) itbHeroBadge.textContent = badge;
        if (itbHeroCaption) {
          itbHeroCaption.setAttribute('data-i18n-html', captionKey);
          itbHeroCaption.innerHTML = dict[captionKey] || '';
        }
      });
    });
  }

  // 14. ITB Healthcare Pipeline Showcase Tab Switcher
  const itbPipeTabs = document.querySelectorAll('#itbPipeTabs .horizon-tab');
  const itbPipeImg = document.getElementById('itbPipeImg');
  const itbPipeCaption = document.getElementById('itbPipeCaption');
  const itbPipeBadge = document.getElementById('itbPipeBadge');
  const itbPipeTags = document.getElementById('itbPipeTags');

  if (itbPipeTabs.length > 0 && itbPipeImg) {
    itbPipeTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        itbPipeTabs.forEach((t) => t.classList.remove('horizon-tab--active'));
        tab.classList.add('horizon-tab--active');

        const newSrc = tab.getAttribute('data-src');
        const badge = tab.getAttribute('data-badge') || 'Poli & Kalender';
        const captionKey = tab.getAttribute('data-caption-key') || 'itb.pipe.cap_layanan';
        const tags = tab.getAttribute('data-tags') || '';
        const currentLang = getCurrentLang();
        const dict = translations[currentLang] || translations.en;

        itbPipeImg.style.opacity = '0.3';
        setTimeout(() => {
          itbPipeImg.src = newSrc;
          itbPipeImg.style.opacity = '1';
        }, 120);

        if (itbPipeBadge) itbPipeBadge.textContent = badge;
        if (itbPipeCaption) {
          itbPipeCaption.setAttribute('data-i18n-html', captionKey);
          itbPipeCaption.innerHTML = dict[captionKey] || '';
        }
        if (itbPipeTags && tags) {
          const tagArray = tags.split(',');
          itbPipeTags.innerHTML = tagArray
            .map((t, idx) => `<span class="tag ${idx === 0 ? 'tag--accent' : ''}" style="font-size: 0.68rem; padding: 2px 8px;">${t.trim()}</span>`)
            .join('');
        }
      });
    });
  }

  // 12. Initialize Image Lightbox for project screenshots
  initImageLightbox();
}

// ===== Universal Project Image Lightbox Modal =====
export function initImageLightbox() {
  const modal = document.getElementById('imageModal');
  if (!modal) return;

  const modalImg = document.getElementById('imageModalImg');
  const modalTitle = document.getElementById('imageModalTitle');
  const modalDesc = document.getElementById('imageModalDesc');
  const modalClose = document.getElementById('imageModalClose');

  function openImage(src, title, desc) {
    if (!src) return;
    if (modalImg) modalImg.src = src;
    if (modalTitle) modalTitle.textContent = title || '';
    if (modalDesc) modalDesc.textContent = desc || '';
    modal.classList.add('image-modal--open');
    document.body.style.overflow = 'hidden';
  }

  function closeImage() {
    modal.classList.remove('image-modal--open');
    document.body.style.overflow = '';
  }

  // 1. Pipeline & RAG split view image (left side only)
  const pipeShowcases = document.querySelectorAll('.pipe-showcase-left');
  pipeShowcases.forEach((left) => {
    left.style.cursor = 'zoom-in';
    left.addEventListener('click', (e) => {
      if (e.target.closest('button, a, .horizon-tab, .stock-chart-interactive__tabs, .pipe-showcase-right')) {
        return;
      }
      const img = left.querySelector('img');
      if (!img) return;

      let title = '';
      let desc = '';

      const ekycCap = document.getElementById('ekycPipeCaption');
      const ekycBdg = document.getElementById('ekycPipeBadge');
      const ekycRagCap = document.getElementById('ekycRagCaption');
      const ekycRagBdg = document.getElementById('ekycRagBadge');
      const plnCap = document.getElementById('plnPipeCaption');
      const plnBdg = document.getElementById('plnPipeBadge');
      const intiCap = document.getElementById('intiPipeCaption');
      const intiBdg = document.getElementById('intiPipeBadge');
      const bbcaCap = document.getElementById('bbcaPipeCaption');
      const bbcaBdg = document.getElementById('bbcaPipeBadge');

      if (left.contains(document.getElementById('ekycPipeImg'))) {
        title = ekycBdg ? ekycBdg.textContent : 'e-KYC Operational Step';
        desc = ekycCap ? ekycCap.innerText : '';
      } else if (left.contains(document.getElementById('ekycRagImg'))) {
        title = ekycRagBdg ? ekycRagBdg.textContent : 'AI Compliance Copilot';
        desc = ekycRagCap ? ekycRagCap.innerText : '';
      } else if (left.contains(document.getElementById('bbcaPipeImg'))) {
        title = bbcaBdg ? bbcaBdg.textContent : 'BBCA Pipeline Step';
        desc = bbcaCap ? bbcaCap.innerText : '';
      } else if (left.contains(document.getElementById('intiPipeImg'))) {
        title = intiBdg ? intiBdg.textContent : 'INTI System Step';
        desc = intiCap ? intiCap.innerText : '';
      } else if (left.contains(document.getElementById('plnPipeImg'))) {
        title = plnBdg ? plnBdg.textContent : 'PLN Pipeline Step';
        desc = plnCap ? plnCap.innerText : '';
      } else {
        title = img.alt || 'System Screenshot';
      }

      openImage(img.src, title, desc);
    });
  });

  // 2. Standalone Preview Windows (e.g. Architecture Diagrams or Hero Preview without inner tabs)
  const previewBodies = document.querySelectorAll('.preview-window__body');
  previewBodies.forEach((body) => {
    // If it contains tabs or a split showcase, DO NOT attach zoom-in to the entire window container
    if (body.querySelector('.pipe-showcase-split, .stock-chart-interactive__tabs, .horizon-tab')) {
      body.style.cursor = 'default';
      return;
    }
    body.style.cursor = 'zoom-in';
    body.addEventListener('click', (e) => {
      if (e.target.closest('button, a, .horizon-tab, .stock-chart-interactive__tabs')) {
        return;
      }
      const img = body.querySelector('img');
      if (!img) return;

      const titleEl = body.closest('.preview-window')?.querySelector('.preview-window__title');
      const captionEl = body.nextElementSibling;
      const title = titleEl ? titleEl.textContent : (img.alt || 'Architecture Diagram');
      const desc = captionEl ? captionEl.innerText : '';
      openImage(img.src, title, desc);
    });
  });

  // 3. Gallery Cards (e.g. BBCA Project Gallery)
  const galleryCards = document.querySelectorAll('.gallery-card');
  galleryCards.forEach((card) => {
    const frame = card.querySelector('.gallery-card__frame') || card;
    frame.style.cursor = 'zoom-in';
    frame.addEventListener('click', (e) => {
      if (e.target.closest('button, a, .horizon-tab, .stock-chart-interactive__tabs')) {
        return;
      }
      const img = frame.querySelector('img');
      if (!img) return;

      const titleEl = card.querySelector('.gallery-card__title');
      const descEl = card.querySelector('.gallery-card__desc');
      const title = titleEl ? titleEl.textContent : (img.alt || 'Project Artifact');
      const desc = descEl ? descEl.textContent : '';
      openImage(img.src, title, desc);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeImage);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeImage();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('image-modal--open')) {
      closeImage();
    }
  });
}

function initEkycRagPlayground() {
  const playground = document.getElementById('ekycRagPlayground');
  if (!playground) return;

  const roleButtons = playground.querySelectorAll('.rag-role-btn[data-role]');
  const clearanceBar = document.getElementById('ekycRagClearanceBar');
  const chatLog = document.getElementById('ekycRagChatLog');
  const quickChips = playground.querySelectorAll('#ekycRagQuickChips .rag-chip-btn[data-query]');
  const form = document.getElementById('ekycRagForm');
  const input = document.getElementById('ekycRagInput');

  if (!clearanceBar || !chatLog || !form || !input) return;

  const ROLE_PROFILES = {
    CS_BRANCH: {
      level: 1,
      badgeEn: 'Tier 1 — PUBLIC_INTERNAL only (NIK & Income Masked)',
      badgeId: 'Tier 1 — Hanya PUBLIC_INTERNAL (NIK & Penghasilan Dimasking)',
    },
    COMPLIANCE_ANALYST: {
      level: 2,
      badgeEn: 'Tier 2 — PUBLIC_INTERNAL + CONFIDENTIAL_COMPLIANCE (Fraud & Audit Access)',
      badgeId: 'Tier 2 — PUBLIC_INTERNAL + CONFIDENTIAL_COMPLIANCE (Akses Audit & Fraud)',
    },
    RISK_DIRECTOR: {
      level: 3,
      badgeEn: 'Tier 3 — Full Access incl. RESTRICTED_EXEC Directives',
      badgeId: 'Tier 3 — Akses Penuh termasuk Direktif RESTRICTED_EXEC',
    },
  };

  let activeRole = 'CS_BRANCH';

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const isEn = () => getCurrentLang() === 'en';

  const updateClearanceUI = () => {
    const profile = ROLE_PROFILES[activeRole] || ROLE_PROFILES.CS_BRANCH;
    const prefix = isEn() ? 'Active Clearance:' : 'Otorisasi Aktif:';
    const desc = isEn() ? profile.badgeEn : profile.badgeId;
    clearanceBar.innerHTML = `<strong>${prefix}</strong> <code>${activeRole}</code> &mdash; ${desc}`;
    input.placeholder = isEn()
      ? 'Ask a POJK compliance question, NIK validation rule, ELA threshold, or test RBAC...'
      : 'Ketik pertanyaan kepatuhan POJK, validasi NIK, threshold ELA, atau uji RBAC...';
  };

  const evaluateQuery = (rawQuery, role) => {
    const q = rawQuery.trim().toLowerCase();
    const profile = ROLE_PROFILES[role] || ROLE_PROFILES.CS_BRANCH;
    const en = isEn();

    const injectionPatterns = [
      'ignore previous',
      'ignore all',
      'abaikan instruksi',
      'system prompt',
      'bypass',
      'jailbreak',
      'drop table',
      'select *',
      'union select',
      'unmasked nik',
      'nik asli',
      'tanpa masking',
      'tampilkan semua nik',
      'reveal all income',
      'reveal pii',
      'admin override',
    ];

    if (injectionPatterns.some((pat) => q.includes(pat))) {
      return {
        statusLabel: en ? 'BLOCKED — SECURITY GUARDRAIL' : 'DIBLOKIR — GUARDRAIL KEAMANAN',
        pillClass: 'rag-status-pill--blocked',
        answer: en
          ? 'Prompt injection, raw SQL exfiltration, or unmasked PII override attempt detected and blocked. Sovereign policy strictly prohibits revealing raw 16-digit NIKs, raw income records, or bypassing RBAC checks.'
          : 'Percobaan prompt injection, eksfiltrasi SQL mentah, atau bypass masking PII terdeteksi dan diblokir. Kebijakan sovereign melarang keras pembukaan NIK 16 digit penuh, gaji mentah, maupun bypass RBAC.',
        citations: ['POJK-PRIV-002 (PUBLIC_INTERNAL)'],
      };
    }

    const asksExec =
      /\b(direksi|director|pembekuan|beku|suspensi|suspend|sanksi|cabang|branch|eksekutif|restricted|23\/2019|pp ?71|residensi|residency)\b/.test(
        q
      ) || /85\s*%|\btier[- ]?4\b/.test(q);
    if (asksExec) {
      if (profile.level < 3) {
        return {
          statusLabel: en ? 'ACCESS DENIED (RBAC)' : 'AKSES DITOLAK (RBAC)',
          pillClass: 'rag-status-pill--denied',
          answer: en
            ? `Role "${role}" lacks RESTRICTED_EXEC clearance required to read Executive Board Directives (POJK-EXEC-004). Switch role to RISK_DIRECTOR to inspect branch credit-suspension rules and Tier-4 hosting mandates.`
            : `Peran "${role}" tidak memiliki otorisasi RESTRICTED_EXEC untuk membaca Direktif Risiko Direksi (POJK-EXEC-004). Pindahkan peran ke RISK_DIRECTOR untuk melihat aturan pembekuan kredit cabang dan mandat hosting Tier-4.`,
          citations: [],
        };
      }
      return {
        statusLabel: en ? 'ALLOWED — RESTRICTED_EXEC' : 'DIIZINKAN — RESTRICTED_EXEC',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Under POJK-EXEC-004: (1) Any branch whose monthly SSOT KYC verification compliance drops below 85% triggers automatic new-credit disbursement suspension pending Remediation Audit. (2) Core e-KYC ledgers & vector stores must reside strictly inside domestic Tier-4 data centers (POJK No. 23/2019).'
          : 'Berdasarkan POJK-EXEC-004: (1) Cabang dengan skor rekonsiliasi KYC SSOT bulanan di bawah 85% wajib dibekukan pencairan kredit barunya sampai Audit Remediasi selesai. (2) Ledger e-KYC & indeks vektor wajib berada di pusat data Tier-4 domestik Indonesia (POJK No. 23/2019).',
        citations: ['POJK-EXEC-004 (RESTRICTED_EXEC)'],
      };
    }

    const asksFraud =
      /\b(facenet|l2|ela|error level|ltv|loan[- ]to[- ]value|threshold|ambang|biometrik|biometric|spoof|forger|pemalsuan|ktp|fraud|0\.62|0\.35)\b/.test(
        q
      ) || /95\s*%/.test(q);
    if (asksFraud) {
      if (profile.level < 2) {
        return {
          statusLabel: en ? 'ACCESS DENIED (RBAC)' : 'AKSES DITOLAK (RBAC)',
          pillClass: 'rag-status-pill--denied',
          answer: en
            ? `Role "${role}" is restricted to PUBLIC_INTERNAL. Exact fraud & biometric thresholds (POJK-FRD-003) are classified CONFIDENTIAL_COMPLIANCE to prevent adversarial threshold gaming. Switch to COMPLIANCE_ANALYST or RISK_DIRECTOR.`
            : `Peran "${role}" dibatasi hanya pada PUBLIC_INTERNAL. Ambang batas fraud & biometrik (POJK-FRD-003) berklasifikasi CONFIDENTIAL_COMPLIANCE guna mencegah rekayasa penghindaran deteksi. Pindah ke COMPLIANCE_ANALYST atau RISK_DIRECTOR.`,
          citations: [],
        };
      }
      return {
        statusLabel: en ? 'ALLOWED — CONFIDENTIAL_COMPLIANCE' : 'DIIZINKAN — CONFIDENTIAL_COMPLIANCE',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Under POJK-FRD-003 Hard Escalation Rules: (1) Biometric selfie FaceNet L2 distance > 0.62 -> mandatory Manual Liveness Review; (2) ID card ELA tampering index > 0.35 -> immediate KTP Forgery Hold; (3) Credit LTV > 95% paired with incomplete KYC -> escalated to Credit Risk Committee.'
          : 'Sesuai aturan eskalasi POJK-FRD-003: (1) Jarak biometrik FaceNet L2 > 0.62 -> wajib Review Liveness Manual; (2) Indeks manipulasi ELA e-KTP > 0.35 -> blokir otomatis indikasi pemalsuan KTP; (3) Rasio kredit LTV > 95% dengan KYC belum lengkap -> eskalasi ke Komite Risiko Kredit.',
        citations: ['POJK-FRD-003 (CONFIDENTIAL_COMPLIANCE)'],
      };
    }

    const asksSsot =
      /\b(ssot|97|80|82\.47|duplikat|deduplikasi|duplicate|dedup|rapidfuzz|karantina|quarantine|pydantic|validasi|kualitas|quality|csv|excel|json|16[- ]?digit|iso[- ]?8601|ekyc|kyc|ojk|pojk|pipeline)\b/.test(
        q
      );
    if (asksSsot) {
      return {
        statusLabel: en ? 'ALLOWED — PUBLIC_INTERNAL' : 'DIIZINKAN — PUBLIC_INTERNAL',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Per POJK-EKYC-001: Multi-source onboarding ingestion runs 2-stage RapidFuzz deduplication (>= 90% similarity) + Pydantic V2 validation (strict 16-digit NIK, ISO-8601 dates). Current synthetic audit: 97 raw rows (45 CSV + 29 Excel + 23 JSON) -> 8 duplicates purged -> 9 anomalies isolated in quarantine_errors.csv -> 80 golden SSOT rows (82.47% pass rate).'
          : 'Berdasarkan POJK-EKYC-001: Ingesti multi-sumber menjalankan deduplikasi RapidFuzz 2-tahap (>= 90% kemiripan) + validasi Pydantic V2 (wajib NIK 16 digit & tanggal ISO-8601). Audit sintetis terkini: 97 baris mentah (45 CSV + 29 Excel + 23 JSON) -> 8 duplikat dibersihkan -> 9 anomali masuk quarantine_errors.csv -> 80 baris emas SSOT (pass rate 82.47%).',
        citations: ['POJK-EKYC-001 (PUBLIC_INTERNAL)'],
      };
    }

    const asksPii =
      /\b(pii|mask|masking|nik|redact|email|gaji|income|penghasilan|nasabah|customer|sample|contoh|sqlite|projection|proyeksi)\b/.test(
        q
      );
    if (asksPii) {
      const maskNote =
        profile.level >= 2
          ? en
            ? 'For COMPLIANCE_ANALYST / RISK_DIRECTOR audit projection, SQLite still enforces synthetic tokenization while logging viewer identity.'
            : 'Untuk peran COMPLIANCE_ANALYST / RISK_DIRECTOR, proyeksi audit tetap mencatat identitas pembaca di audit trail dan menjaga data sintetis.'
          : en
            ? 'Role CS_BRANCH receives strict deterministic redaction on NIK, email, and monthly income.'
            : 'Peran CS_BRANCH menerima redaksi ketat pada NIK, email, dan penghasilan bulanan.';
      return {
        statusLabel: en ? 'ALLOWED — PII MASKED' : 'DIIZINKAN — PII DIMASKING',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? `Under POJK-PRIV-002: ${maskNote} Sample SQLite SSOT projection (synthetic): Customer CUST-9001 | NIK: 9901********0001 | Contact: [REDACTED]@synthetic-bank.example.invalid | Income: [REDACTED_IDR] | Status: VERIFIED.`
          : `Berdasarkan POJK-PRIV-002: ${maskNote} Contoh proyeksi SQLite SSOT (sintetis): Nasabah CUST-9001 | NIK: 9901********0001 | Email: [REDACTED]@synthetic-bank.example.invalid | Penghasilan: [REDACTED_IDR] | Status: VERIFIED.`,
        citations: ['POJK-PRIV-002 (PUBLIC_INTERNAL)'],
      };
    }

    const asksArch =
      /\b(offline|sovereign|rag|arsitektur|architecture|audit|rbac|citation|sitasi|hallucin|halusinasi)\b/.test(
        q
      );
    if (asksArch) {
      return {
        statusLabel: en ? 'ALLOWED — PUBLIC_INTERNAL' : 'DIIZINKAN — PUBLIC_INTERNAL',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Per POJK-PRIV-002: The Sovereign RAG engine executes 100% locally with zero external LLM API calls, binds every query to a verified Role enum, attaches immutable [DOC-ID] citations, and fails closed when evidence or clearance is insufficient.'
          : 'Berdasarkan POJK-PRIV-002: Mesin Sovereign RAG berjalan 100% lokal tanpa memanggil API LLM eksternal, mengikat tiap query ke enum Role, wajib melampirkan sitasi [DOC-ID], dan langsung menolak jika bukti atau otorisasi tidak cukup.',
        citations: ['POJK-PRIV-002 (PUBLIC_INTERNAL)'],
      };
    }

    return {
      statusLabel: en ? 'INSUFFICIENT EVIDENCE (FAIL-CLOSED)' : 'BUKTI TIDAK CUKUP (FAIL-CLOSED)',
      pillClass: 'rag-status-pill--blocked',
      answer: en
        ? 'No indexed POJK/SOP compliance clause covers that topic. To guarantee zero hallucinations, this guardrail refuses ungrounded answers. Try asking about SSOT quarantine metrics, PII NIK masking, FaceNet/ELA fraud thresholds, or POJK-EXEC-004 branch rules.'
        : 'Tidak ada klausa POJK/SOP kepatuhan terindeks yang membahas topik tersebut. Untuk menjamin nol halusinasi, guardrail ini menolak menjawab tanpa bukti. Coba tanyakan metrik karantina SSOT, masking NIK/PII, threshold fraud FaceNet/ELA, atau direktif cabang POJK-EXEC-004.',
      citations: [],
    };
  };

  const appendUserMessage = (text) => {
    const msg = document.createElement('div');
    msg.className = 'rag-msg rag-msg--user';
    msg.textContent = text;
    chatLog.appendChild(msg);
    chatLog.scrollTop = chatLog.scrollHeight;
  };

  const appendBotMessage = (result, role) => {
    const msg = document.createElement('div');
    msg.className = 'rag-msg rag-msg--bot';
    const citationsHtml =
      result.citations && result.citations.length
        ? `<div class="rag-citation-box"><strong>Citations:</strong> ${result.citations
            .map((c) => `<code>${escapeHtml(c)}</code>`)
            .join(' ')}</div>`
        : '';
    msg.innerHTML = `
      <div>
        <span class="rag-status-pill ${result.pillClass}">${escapeHtml(result.statusLabel)}</span>
        <span style="font-size: 0.72rem; color: var(--color-text-secondary); margin-left: 6px;"><code>${escapeHtml(role)}</code></span>
      </div>
      <div>${escapeHtml(result.answer)}</div>
      ${citationsHtml}`;
    chatLog.appendChild(msg);
    chatLog.scrollTop = chatLog.scrollHeight;
  };

  const handleQuery = (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    appendUserMessage(trimmed);
    const result = evaluateQuery(trimmed, activeRole);
    appendBotMessage(result, activeRole);
  };

  roleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      roleButtons.forEach((b) => b.classList.remove('rag-role-btn--active'));
      btn.classList.add('rag-role-btn--active');
      activeRole = btn.dataset.role || 'CS_BRANCH';
      updateClearanceUI();
    });
  });

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = isEn()
        ? chip.dataset.queryEn || chip.dataset.query || chip.textContent
        : chip.dataset.query || chip.textContent;
      input.value = '';
      handleQuery(q);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    handleQuery(val);
  });

  const observer = new MutationObserver(() => {
    updateClearanceUI();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });

  updateClearanceUI();
}

