/**
 * Main JavaScript file for testdito100
 * Modern ES6+ JavaScript with modules
 */

import { Navigation } from './modules/navigation.js';
import { FormHandler } from './modules/forms.js';
import { Utils } from './modules/utils.js';
import { Counter } from './modules/counter.js';

/**
 * Main Application Class
 */
class App {
  constructor() {
    this.navigation = null;
    this.formHandler = null;
    this.counter = null;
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
    
    // Initialize counter component
    this.initializeCounter();
    
    // Initialize smooth scrolling
    this.initializeSmoothScrolling();
    
    // Initialize CTA button
    this.initializeCTAButton();
  }
  
  /**
   * Initialize counter component
   */
  initializeCounter() {
    const counterContainer = document.getElementById('counter-container');
    const counterDisplay = document.getElementById('counter-display');
    const resetButton = document.getElementById('counter-reset');
    
    if (counterContainer) {
      // Initialize counter with options
      this.counter = new Counter(counterContainer, {
        initialValue: 0,
        min: 0,
        max: 10,
        step: 1,
        onChange: (value) => {
          // Update the counter display
          if (counterDisplay) {
            counterDisplay.textContent = value;
          }
        }
      });
      
      // Add reset button functionality
      if (resetButton) {
        resetButton.addEventListener('click', () => {
          this.counter.reset();
        });
      }
    }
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