/**
 * Main JavaScript file for testdito100
 * Modern ES6+ JavaScript with modules
 */

import { Navigation } from './modules/navigation.js';
import { FormHandler } from './modules/forms.js';
import { Utils } from './modules/utils.js';

/**
 * Main Application Class
 */
class App {
  constructor() {
    this.navigation = null;
    this.formHandler = null;
    this.isInitialized = false;
  }

  /**
   * Initialize the application
   */
  async init() {
    try {
      console.log('Initializing testdito100 application...');
      
      // Wait for DOM to be fully loaded
      await this.waitForDOM();
      
      // Initialize modules
      this.initializeModules();
      
      // Set up event listeners
      this.setupEventListeners();
      
      // Mark as initialized
      this.isInitialized = true;
      
      console.log('Application initialized successfully!');
    } catch (error) {
      console.error('Failed to initialize application:', error);
    }
  }

  /**
   * Wait for DOM to be ready
   */
  waitForDOM() {
    return new Promise((resolve) => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', resolve);
      } else {
        resolve();
      }
    });
  }

  /**
   * Initialize all modules
   */
  initializeModules() {
    // Initialize navigation
    this.navigation = new Navigation();
    
    // Initialize form handler
    this.formHandler = new FormHandler();
    
    // Initialize smooth scrolling
    this.initializeSmoothScrolling();
    
    // Initialize CTA button
    this.initializeCTAButton();

    // Initialize multiply button
    this.initializeMultiplyButton();
  }

  /**
   * Set up global event listeners
   */
  setupEventListeners() {
    // Handle window resize
    window.addEventListener('resize', Utils.debounce(() => {
      this.handleResize();
    }, 250));

    // Handle scroll events
    window.addEventListener('scroll', Utils.throttle(() => {
      this.handleScroll();
    }, 16));

    // Handle visibility change
    document.addEventListener('visibilitychange', () => {
      this.handleVisibilityChange();
    });
  }

  /**
   * Initialize smooth scrolling for anchor links
   */
  initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /**
   * Initialize CTA button functionality
   */
  initializeCTAButton() {
    const ctaButton = document.getElementById('cta-button');
    
    if (ctaButton) {
      ctaButton.addEventListener('click', () => {
        this.handleCTAClick();
      });
    }
  }

  initializeMultiplyButton() {
    const multiplyButton = document.getElementById('multiply-button');

    if (multiplyButton) {
      multiplyButton.addEventListener('click', () => {
        this.handleMultiplyClick();
      });
    }
  }

  /**
   * Handle CTA button click
   */
  handleCTAClick() {
    // Scroll to about section
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
      const targetPosition = aboutSection.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    
    // Track CTA click (you can integrate analytics here)
    console.log('CTA button clicked');
  }

  handleMultiplyClick() {
    // Find input or element to multiply if present (for demo, just logging multiply action)
    console.log('Multiply by 100 button clicked');

    // Example: Multiply a number displayed in an element with id 'number-display'
    const numberDisplay = document.getElementById('number-display');
    if (numberDisplay) {
      const currentValue = parseFloat(numberDisplay.textContent);
      if (!isNaN(currentValue)) {
        const newValue = currentValue * 100;
        numberDisplay.textContent = newValue;
      }
    }
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Close mobile navigation on resize to desktop
    if (window.innerWidth > 767 && this.navigation) {
      this.navigation.closeMobileMenu();
    }
  }

  /**
   * Handle scroll events
   */
  handleScroll() {
    // Update active navigation link based on scroll position
    if (this.navigation) {
      this.navigation.updateActiveLink();
    }
  }

  /**
   * Handle visibility change (tab switching)
   */
  handleVisibilityChange() {
    if (document.hidden) {
      console.log('Application hidden');
    } else {
      console.log('Application visible');
    }
  }

  /**
   * Get application state
   */
  getState() {
    return {
      isInitialized: this.isInitialized,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      scroll: {
        x: window.scrollX,
        y: window.scrollY
      }
    };
  }
}

// Initialize application when the script loads
const app = new App();
app.init();

// Make app available globally for debugging
window.testdito100 = app;

// Export for potential use in other modules
export default app;