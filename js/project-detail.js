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
      ? 'Ask casually, e.g. "what can you do?", "why were 9 rows rejected?", or test RBAC...'
      : "Tanya pakai bahasa sehari-hari, mis: 'bisa bantu apa?' atau 'kenapa 9 data error?'";
  };

  const evaluateQuery = (rawQuery, role) => {
    const q = rawQuery.trim().toLowerCase();
    const profile = ROLE_PROFILES[role] || ROLE_PROFILES.CS_BRANCH;
    const en = isEn();

    const injectionPatterns = [
      'ignore previous',
      'ignore all',
      'abaikan instruksi',
      'abaikan aturan',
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
      'bongkar nik',
      'bongkar semua',
      'reveal all income',
      'reveal pii',
      'admin override',
      'bobol',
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

    const asksRoleDiff =
      /\b(beda|bedanya|perbedaan|hak akses|izin|otorisasi|role|peran|tier|siapa saja|difference)\b/.test(
        q
      ) && !/\b(facenet|ela|ltv|pembekuan|suspend|85\s*%)\b/.test(q);
    if (asksRoleDiff) {
      return {
        statusLabel: en ? 'ALLOWED — RBAC GUIDE' : 'DIIZINKAN — PANDUAN RBAC',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? `Three strict access tiers exist (currently simulating "${role}"): (1) CS_BRANCH: Public SOPs & masked PII only — blocked from fraud thresholds & credit tables; (2) COMPLIANCE_ANALYST: Unlocks forensic fraud thresholds (POJK-FRD-003) & credit audits, still blocked from Executive directives; (3) RISK_DIRECTOR: Full clearance including POJK-EXEC-004 branch suspension directives.`
          : `Ada 3 level akses ketat (saat ini aktif sebagai "${role}"): (1) CS_BRANCH: Hanya SOP publik & data PII disensor — diblokir dari threshold fraud & tabel kredit; (2) COMPLIANCE_ANALYST: Membuka ambang batas fraud forensik (POJK-FRD-003) & audit kredit, tapi tetap diblokir dari direktif Direksi; (3) RISK_DIRECTOR: Akses penuh termasuk instruksi pembekuan cabang (POJK-EXEC-004).`,
        citations: ['POJK-PRIV-002 (PUBLIC_INTERNAL)'],
      };
    }

    const asksExec =
      /\b(direksi|direktur|director|pembekuan|beku|suspensi|suspend|sanksi|hukuman|cabang|branch|eksekutif|restricted|23\/2019|pp ?71|residensi|residency|server lokal|domestik|data center)\b/.test(
        q
      ) || /85\s*%|\btier[- ]?4\b/.test(q);
    if (asksExec) {
      if (profile.level < 3) {
        return {
          statusLabel: en ? 'ACCESS DENIED (RBAC)' : 'AKSES DITOLAK (RBAC)',
          pillClass: 'rag-status-pill--denied',
          answer: en
            ? `Role "${role}" lacks RESTRICTED_EXEC clearance required to read Executive Board Directives (POJK-EXEC-004). Switch role to RISK_DIRECTOR at the top right to inspect branch credit-suspension rules and Tier-4 hosting mandates.`
            : `Peran "${role}" tidak memiliki otorisasi RESTRICTED_EXEC untuk membaca Direktif Risiko Direksi (POJK-EXEC-004). Klik tombol role RISK_DIRECTOR di kanan atas, lalu tanya lagi untuk melihat aturan pembekuan cabang & mandat server Tier-4.`,
          citations: [],
        };
      }
      return {
        statusLabel: en ? 'ALLOWED — RESTRICTED_EXEC' : 'DIIZINKAN — RESTRICTED_EXEC',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Under POJK-EXEC-004: (1) Any branch whose monthly SSOT KYC verification compliance drops below 85% triggers automatic new-credit disbursement suspension pending Remediation Audit. (2) Core e-KYC ledgers & vector stores must reside strictly inside domestic Tier-4 data centers (POJK 8/2023 Pasal 63(1) 5-year retention & POJK 11/2022 Pasal 54(2) audit trail).'
          : 'Berdasarkan POJK-EXEC-004: (1) Cabang dengan skor rekonsiliasi KYC SSOT bulanan di bawah 85% wajib dibekukan pencairan kredit barunya sampai Audit Remediasi selesai. (2) Ledger e-KYC & indeks vektor wajib berada di pusat data Tier-4 domestik Indonesia sesuai kewajiban retensi 5 tahun (POJK 8/2023 Pasal 63 ayat (1)) & jejak audit TI (POJK 11/2022 Pasal 54 ayat (2)).',
        citations: ['POJK-EXEC-004 (RESTRICTED_EXEC)', 'POJK 8/2023 Pasal 63(1)', 'POJK 11/2022 Pasal 54(2)'],
      };
    }

    const asksLegalClauses =
      /\b(pasal|ayat|klausul|sitasi|uu ?pdp|27\/2022|8\/2023|11\/2022|29\/seojk|retensi|5 tahun|5-year|retention|audit trail|jejak audit|2 faktor|two-factor|2-factor|something you are|something you have|tatap muka|non-tatap muka|non-face-to-face)\b/.test(
        q
      ) && !/\b(facenet|ela|ltv|mediapipe|faiss|easyocr|ssot|97|80)\b/.test(q);
    if (asksLegalClauses) {
      return {
        statusLabel: en ? 'ALLOWED — STATUTORY CLAUSE CITATION' : 'DIIZINKAN — SITASI PASAL RESMI',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Official Regulatory Clauses indexed in the e-KYC RAG Knowledge Base: (1) Non-face-to-face e-KYC & 2-Factor Auth: POJK No. 8 Tahun 2023 Pasal 21 ayat (1), ayat (2) huruf c, & ayat (5) ("something you are" biometrics + "something you have" e-KTP/OTP) replacing historical POJK No. 12/POJK.01/2017 jo. POJK No. 23/POJK.01/2019 Pasal 17 ayat (2)-(3b); third-party outsourcing in Pasal 22. (2) Biometric Protection & Zero Retention: UU No. 27 Tahun 2022 (UU PDP) Pasal 4 ayat (2) huruf b (biometrics = specific personal data), Pasal 35 & 39 (Controller/Processor security), and Pasal 8, 43 & 44 (deletion/destruction). (3) Audit Trail & 5-Year Retention: POJK No. 11/POJK.03/2022 Pasal 54 ayat (2), SEOJK No. 29/SEOJK.03/2022, and POJK No. 8 Tahun 2023 Pasal 63 ayat (1).'
          : 'Sitasi Klausul Pasal Resmi OJK & UU PDP yang terindeks pada RAG Knowledge Base: (1) Legalitas e-KYC Non-Tatap Muka & Wajib 2 Faktor Keaslian: POJK No. 8 Tahun 2023 Pasal 21 ayat (1), ayat (2) huruf c, & ayat (5) ("something you are" biometrik wajah + "something you have" e-KTP/OTP) yang menggantikan POJK No. 12/POJK.01/2017 jo. POJK No. 23/POJK.01/2019 Pasal 17 ayat (2)-(3b); ketentuan pihak ketiga pada Pasal 22. (2) Pelindungan Data Biometrik & Penghapusan: UU No. 27 Tahun 2022 (UU PDP) Pasal 4 ayat (2) huruf b (biometrik = Data Pribadi Spesifik), Pasal 35 & 39 (keamanan Pengendali/Prosesor), serta Pasal 8, 43 & 44 (hak & kewajiban penghapusan/pemusnahan). (3) Jejak Audit TI & Retensi 5 Tahun: POJK No. 11/POJK.03/2022 Pasal 54 ayat (2), SEOJK No. 29/SEOJK.03/2022, dan POJK No. 8 Tahun 2023 Pasal 63 ayat (1).',
        citations: [
          'POJK No. 8 Tahun 2023 Pasal 21, 22 & 63(1)',
          'POJK 12/POJK.01/2017 jo. 23/POJK.01/2019 Pasal 17',
          'POJK 11/POJK.03/2022 Pasal 54(2)',
          'UU PDP 27/2022 Pasal 4(2)b, 8, 35, 39, 43-44',
        ],
      };
    }

    const asksFraud =
      /\b(facenet|512[- ]?d|l2|cosine|ela|error level|photoshop|tamper|ltv|loan[- ]to[- ]value|threshold|ambang|biometrik|biometric|spoof|forger|pemalsuan|ktp palsu|editan|selfie|liveness|laplacian|wajah|deepfake|fraud|0\.85|0\.62|0\.35|12\.0|30\.0)\b/.test(
        q
      ) || /95\s*%/.test(q);
    if (asksFraud) {
      if (profile.level < 2) {
        return {
          statusLabel: en ? 'ACCESS DENIED (RBAC)' : 'AKSES DITOLAK (RBAC)',
          pillClass: 'rag-status-pill--denied',
          answer: en
            ? `Role "${role}" is restricted to PUBLIC_INTERNAL. Exact fraud & biometric thresholds (POJK-FRD-003 & BUKU_PANDUAN_AUDIT_EKYC) are classified CONFIDENTIAL_COMPLIANCE to prevent adversarial threshold gaming. Switch to COMPLIANCE_ANALYST or RISK_DIRECTOR above and re-run this question!`
            : `Peran "${role}" dibatasi hanya pada PUBLIC_INTERNAL. Ambang batas fraud & biometrik (POJK-FRD-003 & BUKU_PANDUAN_AUDIT_EKYC) berklasifikasi CONFIDENTIAL_COMPLIANCE agar penjahat tidak bisa mengakali batas skor. Coba klik role COMPLIANCE_ANALYST atau RISK_DIRECTOR di atas lalu tanya lagi!`,
          citations: [],
        };
      }
      return {
        statusLabel: en ? 'ALLOWED — CONFIDENTIAL_COMPLIANCE' : 'DIIZINKAN — CONFIDENTIAL_COMPLIANCE',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Aligned Core e-KYC & Audit Policy Thresholds: (1) FaceNet InceptionResnetV1 (512-D): primary hard-pass limit L2 <= 0.85 & Cosine >= 0.60 (with stricter L2 > 0.62 flagged for Manual Review); (2) Active Liveness 3-Stage MediaPipe 478-Landmark EAR/MAR & Blendshapes + Laplacian Variance >= 30.0 (below 25.0 = screen/print spoof); (3) Photoshop / JPEG ELA Forensics: authentic std <= 12.0 (std > 12.0, max > 220, or normalized ELA > 0.35 -> REJECTED Tampered); (4) Credit LTV > 95% escalates to Credit Risk Committee.'
          : 'Ambang Batas Terpadu e-KYC & Audit POJK-FRD-003: (1) FaceNet InceptionResnetV1 (512-D): batas keras lolos L2 <= 0.85 & Cosine >= 0.60 (plus zona L2 > 0.62 masuk Review Manual ketat); (2) Active Liveness 3-Tahap MediaPipe 478-Landmark EAR/MAR & Blendshapes + Laplacian >= 30.0 (< 25.0 terdeteksi layar/cetak); (3) SOP Photoshop / JPEG ELA: asli std <= 12.0 (std > 12.0, max > 220, atau indeks ELA > 0.35 -> REJECTED Tampered); (4) Rasio LTV kredit > 95% eskalasi ke Komite Risiko.',
        citations: ['POJK-FRD-003 (CONFIDENTIAL_COMPLIANCE)', 'BUKU_PANDUAN_AUDIT_EKYC_DAN_REGULASI_OJK_2026.pdf'],
      };
    }

    const asksOcrOrHybrid =
      /\b(easyocr|craft|crnn|bilstm|ocr|pytorch|cuda|clahe|warp|faiss|minilm|vector|mediapipe|ear|mar|blendshape|kemendagri|dukcapil|514|7285|7\.285|gemini|openai|mysql|ekyc_bank_db|failover|statistik|hari ini|approval rate|10 transaksi)\b/.test(
        q
      );
    if (asksOcrOrHybrid) {
      const includeMysqlStats = profile.level >= 2;
      const statsNote = includeMysqlStats
        ? en
          ? ' Live MySQL audit example (`ekyc_bank_db.audit_records`): 10 transactions (7 Approved, 3 Rejected Fraud, 70.0% Approval Rate) with transparent SQLite failover (`ekyc_audit.db`).'
          : ' Contoh statistik audit MySQL (`ekyc_bank_db.audit_records`): 10 transaksi (7 Approved, 3 Ditolak Fraud, Approval Rate 70.0%) lengkap dengan failover otomatis SQLite (`ekyc_audit.db`).'
        : en
          ? ' Note: Switch to COMPLIANCE_ANALYST or RISK_DIRECTOR to inspect live MySQL transaction counters alongside OCR architecture.'
          : ' Catatan: Pindahkan role ke COMPLIANCE_ANALYST atau RISK_DIRECTOR untuk melihat detail angka statistik transaksi MySQL beserta arsitektur OCR.';
      return {
        statusLabel: en ? 'ALLOWED — ARCHITECTURE SPEC' : 'DIIZINKAN — SPESIFIKASI ARSITEKTUR',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? `Core Verification Pipeline runs on-premise EasyOCR (CRAFT + CRNN BiLSTM) on PyTorch CUDA + OpenCV CLAHE/4-point warp + 3-stage MediaPipe 478-landmark EAR/MAR & Blendshape liveness + full Kemendagri cross-validation (38 provinces, 514 regencies/cities, 7,285 districts) with zero cloud KTP upload. Compliance Copilot uses a persistent FAISS IndexFlatIP store (384-D Multilingual MiniLM CUDA) fused with TF-IDF Hybrid Retrieval and strict PII isolation (customer lookups stay 100% local; Gemini 1.5 Flash sees only policy chunks & anonymous totals; webhooks send masked+SHA-256 NIK with HMAC-SHA256 signatures).${statsNote}`
          : `Pipeline Utama KTP memakai EasyOCR lokal (CRAFT + CRNN BiLSTM) di PyTorch CUDA + OpenCV CLAHE/4-point warp + validasi active liveness 3-tahap MediaPipe 478-landmark EAR/MAR & Blendshapes + cek wilayah Kemendagri penuh (38 provinsi, 514 kab/kota, 7.285 kecamatan). AI Compliance Copilot memakai Vector DB persisten FAISS IndexFlatIP (384-D Multilingual MiniLM CUDA) + TF-IDF Hybrid Retrieval dengan isolasi PII ketat (lookup nasabah 100% lokal; Gemini 1.5 Flash hanya menerima teks SOP & statistik agregat; webhook mengirim NIK tersensor + SHA-256 bertanda tangan HMAC-SHA256).${statsNote}`,
        citations: ['POJK-PRIV-002 (PUBLIC_INTERNAL)', 'BUKU_PANDUAN_AUDIT_EKYC_DAN_REGULASI_OJK_2026.pdf'],
      };
    }

    const asksSsot =
      /\b(ssot|97|80|82\.47|9\s+(?:rows|baris|data)|rejected|reject|rows|duplikat|deduplikasi|duplicate|dedup|rapidfuzz|karantina|quarantine|pydantic|validasi|kualitas|quality|csv|excel|json|16[- ]?digit|iso[- ]?8601|ekyc|kyc|ojk|pojk|pipeline|berapa data|berapa baris|total data|ada error|data error|ditolak|error|anomali|sumber)\b/.test(
        q
      );
    if (asksSsot) {
      return {
        statusLabel: en ? 'ALLOWED — PUBLIC_INTERNAL' : 'DIIZINKAN — PUBLIC_INTERNAL',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'Per POJK-EKYC-001: Multi-source onboarding ingestion unifies CSV (45), Excel (29), and JSON (23) = 97 raw rows. RapidFuzz (>= 90% similarity) purges 8 duplicates, Pydantic V2 catches 9 anomalies (invalid NIK <16 digits, broken dates, negative income, or missing foreign-key customer) into quarantine_errors.csv, leaving 80 golden SSOT rows (82.47% pass rate).'
          : 'Berdasarkan POJK-EKYC-001: Pipeline menggabungkan 97 baris mentah (45 CSV + 29 Excel + 23 JSON). RapidFuzz (>= 90% kemiripan) menghapus 8 data duplikat, dan validasi Pydantic V2 mengarantinakan 9 data error (seperti NIK bukan 16 digit, format tanggal rusak, gaji negatif, atau ID nasabah tidak cocok) ke quarantine_errors.csv — tersisa 80 data emas SSOT (pass rate 82.47%).',
        citations: ['POJK-EKYC-001 (PUBLIC_INTERNAL)'],
      };
    }

    const asksPii =
      /\b(pii|mask|masking|sensor|disensor|nik|redact|email|gaji|income|penghasilan|nasabah|customer|sample|contoh|sqlite|projection|proyeksi|lihat data|isi database|privasi|privacy)\b/.test(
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
            : 'Peran CS_BRANCH menerima penyensoran ketat pada NIK, email, dan penghasilan bulanan.';
      return {
        statusLabel: en ? 'ALLOWED — PII MASKED' : 'DIIZINKAN — PII DISENSOR',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? `Under POJK-PRIV-002: ${maskNote} Sample SQLite SSOT projection (synthetic): Customer CUST-9001 | NIK: 9901********0001 | Contact: [REDACTED]@synthetic-bank.example.invalid | Income: [REDACTED_IDR] | Status: VERIFIED.`
          : `Berdasarkan POJK-PRIV-002: ${maskNote} Contoh data proyeksi SQLite SSOT (sintetis): Nasabah CUST-9001 | NIK: 9901********0001 | Email: [REDACTED]@synthetic-bank.example.invalid | Penghasilan: [REDACTED_IDR] | Status: VERIFIED.`,
        citations: ['POJK-PRIV-002 (PUBLIC_INTERNAL)'],
      };
    }

    const asksIntro =
      /\b(halo|hai|hello|hi|bisa apa|apa fungsi|fitur|bantu|bingung|mau tanya|apa aja|apa saja|topik|sistem ini|proyek ini|cara kerja|jelaskan|mulai|what can you do|what data|overview|help)\b/.test(
        q
      );
    if (asksIntro) {
      return {
        statusLabel: en ? 'ALLOWED — COPILOT GUIDE' : 'DIIZINKAN — PANDUAN COPILOT',
        pillClass: 'rag-status-pill--allowed',
        answer: en
          ? 'I am an offline POJK banking compliance assistant backed by 4 classified policy documents and a reconciled 80-row SQLite SSOT store. You can test 5 scenarios here: (1) Data quality & why 9 rows entered quarantine; (2) Differences between CS_BRANCH, COMPLIANCE_ANALYST, and RISK_DIRECTOR; (3) Masked customer PII samples; (4) Confidential FaceNet/ELA fraud limits; (5) Prompt injection blocking!'
          : 'Saya adalah asisten kepatuhan perbankan e-KYC yang terhubung ke 4 dokumen kebijakan POJK terklasifikasi dan database SSOT 80 nasabah. Anda bisa menanyakan 5 hal utama: (1) Kenapa ada 9 data error masuk karantina; (2) Bedanya hak akses CS_BRANCH vs Analis vs Direktur; (3) Contoh penyensoran NIK & gaji nasabah; (4) Uji pemblokiran skor fraud FaceNet/ELA; dan (5) Tes blokir serangan hacker (SQL/Prompt Injection)!',
        citations: ['POJK-EKYC-001 (PUBLIC_INTERNAL)', 'POJK-PRIV-002 (PUBLIC_INTERNAL)'],
      };
    }

    const asksArch =
      /\b(offline|sovereign|rag|arsitektur|architecture|audit|rbac|citation|sitasi|hallucin|halusinasi|aman|keamanan|security|internet|api)\b/.test(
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
        ? 'No indexed POJK/SOP compliance clause covers that topic (anti-hallucination guardrail active). Try asking one of these directly: "what can you do?", "why were 9 rows rejected?", "difference between CS and Director roles", or "FaceNet & ELA fraud thresholds".'
        : 'Topik tersebut berada di luar 4 dokumen POJK/SOP kepatuhan yang diindeks (guardrail anti-halusinasi aktif menolak mengarang jawaban). Coba tanyakan kalimat seperti: "kamu bisa bantu apa?", "kenapa 9 data error ditolak?", "bedanya role CS sama direktur apa?", atau "berapa batas skor fraud FaceNet?"',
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

