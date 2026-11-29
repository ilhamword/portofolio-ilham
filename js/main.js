// ===== Main Entry =====
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initI18n } from './i18n.js';
import { initCertificatesModal } from './certificates.js';
import { initProjectDetailTabs } from './project-detail.js';

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize i18n translations
  initI18n();

  // 2. Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 3. Initialize navigation
  initNavigation();

  // 4. Initialize scroll reveal animations
  initAnimations();

  // 5. Initialize certificate preview modal
  initCertificatesModal();

  // 6. Initialize project detail interactive tabs
  initProjectDetailTabs();

  // 7. Initialize hero console showcase tabs
  initHeroConsoleTabs();

  // 8. Initialize homepage project category filters
  initProjectFilters();
});

// ===== Hero Console Interactive Showcase =====
function initHeroConsoleTabs() {
  const tabs = document.querySelectorAll('#heroConsoleTabs .console-tab');
  if (!tabs.length) return;

  const panes = {
    pln: document.getElementById('pane-pln'),
    inti: document.getElementById('pane-inti'),
    bbca: document.getElementById('pane-bbca'),
    ekyc: document.getElementById('pane-ekyc')
  };

  let currentIndex = 0;
  const projectKeys = ['pln', 'inti', 'bbca', 'ekyc'];
  let isHovered = false;

  function switchTab(targetKey) {
    tabs.forEach((tab) => {
      if (tab.getAttribute('data-project') === targetKey) {
        tab.classList.add('console-tab--active');
      } else {
        tab.classList.remove('console-tab--active');
      }
    });

    Object.keys(panes).forEach((k) => {
      if (panes[k]) {
        if (k === targetKey) {
          panes[k].classList.add('console-pane--active');
        } else {
          panes[k].classList.remove('console-pane--active');
        }
      }
    });

    currentIndex = projectKeys.indexOf(targetKey);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const project = tab.getAttribute('data-project');
      if (project) {
        switchTab(project);
      }
    });
  });

  const consoleEl = document.querySelector('.hero-console');
  if (consoleEl) {
    consoleEl.addEventListener('mouseenter', () => { isHovered = true; });
    consoleEl.addEventListener('mouseleave', () => { isHovered = false; });
  }

  // Gentle auto-rotation every 7 seconds when not hovered
  setInterval(() => {
    if (!isHovered && document.visibilityState === 'visible') {
      currentIndex = (currentIndex + 1) % projectKeys.length;
      switchTab(projectKeys[currentIndex]);
    }
  }, 7000);
}

// ===== Homepage Project Category Filtering =====
function initProjectFilters() {
  const filterBar = document.getElementById('projectFilters');
  const projectsGrid = document.querySelector('#projects .projects__grid');
  if (!filterBar || !projectsGrid) return;

  const buttons = filterBar.querySelectorAll('.filter-btn');
  const cards = projectsGrid.querySelectorAll('.project-card[data-categories]');
  const secondaryWrap = projectsGrid.querySelector('.projects__secondary');

  function applyFilter(filterKey) {
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === filterKey;
      btn.classList.toggle('filter-btn--active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    cards.forEach((card) => {
      const categories = (card.getAttribute('data-categories') || '').split(/\s+/);
      const visible = filterKey === 'all' || categories.includes(filterKey);
      card.classList.toggle('project-card--hidden', !visible);
      if (visible) {
        card.classList.add('reveal--visible');
      }
    });

    if (secondaryWrap) {
      const secondaryCards = secondaryWrap.querySelectorAll('.project-card:not(.project-card--hidden)');
      const count = secondaryCards.length;
      secondaryWrap.classList.toggle('projects__secondary--hidden', count === 0);
      secondaryWrap.classList.toggle('projects__secondary--cols-1', count === 1);
      secondaryWrap.classList.toggle('projects__secondary--cols-2', count === 2);
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterKey = btn.getAttribute('data-filter') || 'all';
      applyFilter(filterKey);
    });
  });
}
