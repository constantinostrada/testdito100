# Counter Feature Documentation

## Overview

The Counter is a fully functional, accessible web component that allows users to increment, decrement, and reset a numeric counter value.

## Features

### Core Functionality

- ✅ **Increment**: Increase the counter value by 1
- ✅ **Decrement**: Decrease the counter value by 1
- ✅ **Reset**: Reset the counter back to 0

### Additional Features

- 🎨 **Visual Feedback**: Color-coded display (green for positive, red for negative, gray for zero)
- 💾 **Persistence**: Counter value is saved to localStorage and restored on page reload
- ⌨️ **Keyboard Shortcuts**:
  - Arrow Up (↑) or Plus (+) key to increment
  - Arrow Down (↓) or Minus (-) key to decrement
  - Ctrl/Cmd + R to reset (when counter is visible)
- ✨ **Animations**: Smooth pulse animation on value changes
- 📱 **Responsive Design**: Works perfectly on mobile, tablet, and desktop devices
- ♿ **Accessibility**: Full ARIA support with screen reader announcements

## Usage

### HTML Structure

```html
<div id="counter" class="counter">
  <div
    class="counter__display"
    aria-live="polite"
    aria-label="Current count: 0"
  >
    0
  </div>
  <div class="counter__controls">
    <button
      class="btn btn--counter counter__btn--decrement"
      aria-label="Decrement counter"
    >
      <span aria-hidden="true">−</span>
    </button>
    <button
      class="btn btn--counter counter__btn--reset"
      aria-label="Reset counter to zero"
    >
      Reset
    </button>
    <button
      class="btn btn--counter counter__btn--increment"
      aria-label="Increment counter"
    >
      <span aria-hidden="true">+</span>
    </button>
  </div>
  <p class="counter__hint">
    <small>Tip: Use arrow keys (↑/↓) or +/- to control the counter</small>
  </p>
</div>
```

### JavaScript API

```javascript
// Initialize counter
const counter = new Counter('counter');

// Get current value
const value = counter.getValue(); // returns number

// Set specific value
counter.setValue(42);

// Increment
counter.increment();

// Decrement
counter.decrement();

// Reset
counter.reset();
```

## Technical Details

### Module Location

- **JavaScript**: `src/js/modules/counter.js`
- **Styles**: `src/css/components.css`
- **Tests**: `tests/counter.test.js`

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### LocalStorage

The counter automatically saves its value to localStorage under the key `counter-value`. This allows the counter to persist across page reloads and browser sessions.

### Accessibility Features

- ARIA live region for screen reader announcements
- Descriptive aria-labels on all interactive elements
- Keyboard navigation support
- Focus indicators for keyboard users
- Reduced motion support for users with motion sensitivity

### Styling

The counter uses CSS custom properties (variables) defined in the project's main stylesheet:

- `--success-color`: Green color for positive values
- `--danger-color`: Red color for negative values
- `--secondary-color`: Gray color for zero value
- `--spacing-*`: Consistent spacing throughout
- `--transition-base`: Smooth transitions

### Responsive Breakpoints

- **Mobile** (< 576px): Stacked buttons, smaller display
- **Tablet** (576px - 767px): Medium-sized display
- **Desktop** (> 767px): Full-sized display with horizontal buttons

## Examples

### Basic Usage

Simply navigate to the Counter section on the page and use the buttons or keyboard shortcuts to interact with it.

### Programmatic Control

```javascript
// Access the counter instance through the global app object
const counter = window.testdito100.counter;

// Set a specific value
counter.setValue(100);

// Increment by clicking or calling method
counter.increment();

// Check current value
console.log(counter.getValue()); // 101
```

## Testing

The counter includes comprehensive unit tests covering:

- Initialization
- Increment/Decrement operations
- Reset functionality
- LocalStorage persistence
- Value setting and validation
- Display class updates
- Accessibility features

Run tests with:

```bash
npm test
```

## Future Enhancements

Possible future improvements:

- Custom increment/decrement step size
- Min/max value constraints
- Multiple counter instances on the same page
- Counter history/undo functionality
- Animation customization options
- Export/import counter state

## Support

For issues or questions about the counter feature, please refer to the main project documentation or create an issue in the repository.
