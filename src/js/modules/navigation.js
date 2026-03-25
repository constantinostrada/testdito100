/**
 * Navigation Module
 * Handles mobile menu toggle and active link updates
 */

export class Navigation {
  constructor() {
    this.navToggle = document.getElementById('nav-toggle');
    this.navMenu = document.getElementById('nav-menu');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.isMenuOpen = false;

    this.init();
  }

  /**
   * Initialize navigation
   */
  init() {
    this.setupEventListeners();
    this.updateActiveLink();
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    // Mobile menu toggle
    if (this.navToggle) {
      this.navToggle.addEventListener('click', () => {
        this.toggleMobileMenu();
      });
    }

    // Close menu when clicking on nav links (mobile)
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (this.isMenuOpen) {
          this.closeMobileMenu();
        }
      });
    });

    // Close menu when clicking outside (mobile)
    document.addEventListener('click', e => {
      if (this.isMenuOpen && !e.target.closest('.nav')) {
        this.closeMobileMenu();
      }
    });

    // Handle escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this.isMenuOpen) {
        this.closeMobileMenu();
      }
    });
  }

  /**
   * Toggle mobile menu
   */
  toggleMobileMenu() {
    if (this.isMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  /**
   * Open mobile menu
   */
  openMobileMenu() {
    if (!this.navMenu || !this.navToggle) return;

    this.navMenu.classList.add('nav__menu--open');
    this.navToggle.classList.add('nav__toggle--open');
    this.navToggle.setAttribute('aria-expanded', 'true');
    this.isMenuOpen = true;

    // Focus first menu item for accessibility
    const firstLink = this.navMenu.querySelector('.nav__link');
    if (firstLink) {
      firstLink.focus();
    }
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu() {
    if (!this.navMenu || !this.navToggle) return;

    this.navMenu.classList.remove('nav__menu--open');
    this.navToggle.classList.remove('nav__toggle--open');
    this.navToggle.setAttribute('aria-expanded', 'false');
    this.isMenuOpen = false;
  }

  /**
   * Update active navigation link based on scroll position
   */
  updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
    const scrollPosition = window.scrollY + headerHeight + 50;

    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute('id');
      }
    });

    // Update active link
    this.navLinks.forEach(link => {
      link.classList.remove('nav__link--active');

      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('nav__link--active');
      }
    });
  }

  /**
   * Get current active section
   */
  getCurrentSection() {
    const activeLink = document.querySelector('.nav__link--active');
    return activeLink ? activeLink.getAttribute('href').substring(1) : null;
  }

  /**
   * Navigate to section
   */
  navigateToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
      const targetPosition = section.offsetTop - headerHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Close mobile menu if open
      if (this.isMenuOpen) {
        this.closeMobileMenu();
      }
    }
  }
}
