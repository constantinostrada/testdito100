# Quick Start Guide - Counter Feature

## 🚀 Getting Started in 30 Seconds

### Step 1: Open the Website

Simply open `index.html` in your web browser (no build step needed!)

### Step 2: Navigate to Counter

Click on **"Counter"** in the navigation menu, or scroll down to the Counter section

### Step 3: Start Counting!

- Click **+** to increment
- Click **−** to decrement
- Click **Reset** to go back to 0

That's it! You're counting! 🎉

## 🎮 Controls

### Mouse/Touch

| Button           | Action        |
| ---------------- | ------------- |
| **+** button     | Increase by 1 |
| **−** button     | Decrease by 1 |
| **Reset** button | Set to 0      |

### Keyboard Shortcuts

| Key             | Action        |
| --------------- | ------------- |
| ↑ or +          | Increase by 1 |
| ↓ or −          | Decrease by 1 |
| Ctrl+R or Cmd+R | Reset to 0    |

## 🎨 Visual Feedback

The counter display changes color based on the value:

- 🟢 **Green** = Positive numbers
- 🔴 **Red** = Negative numbers
- ⚪ **Gray** = Zero

## 💾 Automatic Saving

Your counter value is automatically saved!

- Close the browser
- Come back later
- Your count is still there! ✨

## 📱 Mobile Friendly

The counter works perfectly on:

- 📱 Phones
- 📱 Tablets
- 💻 Desktops
- 🖥️ Large screens

## ♿ Accessibility

The counter is fully accessible:

- ✅ Screen reader support
- ✅ Keyboard navigation
- ✅ High contrast support
- ✅ Focus indicators
- ✅ ARIA labels

## 🔧 Advanced Usage

### Via Browser Console

Open DevTools (F12) and try these commands:

```javascript
// Get the counter instance
const counter = window.testdito100.counter;

// Check current value
counter.getValue();
// → returns: 0 (or whatever the current count is)

// Set a specific value
counter.setValue(100);
// Counter now shows 100

// Programmatically increment
counter.increment();
// Counter now shows 101

// Programmatically decrement
counter.decrement();
// Counter now shows 100

// Programmatically reset
counter.reset();
// Counter now shows 0
```

### Examples

#### Example 1: Quick Jump to High Number

```javascript
window.testdito100.counter.setValue(9999);
```

#### Example 2: Count Down from 10

```javascript
const counter = window.testdito100.counter;
counter.setValue(10);
let interval = setInterval(() => {
  if (counter.getValue() <= 0) {
    clearInterval(interval);
    alert('Blast off! 🚀');
  } else {
    counter.decrement();
  }
}, 1000);
```

#### Example 3: Random Counter Value

```javascript
const randomValue = Math.floor(Math.random() * 100);
window.testdito100.counter.setValue(randomValue);
```

## 💡 Tips & Tricks

### Tip 1: Keyboard Shortcuts

Use keyboard shortcuts for faster counting - they work even when buttons aren't focused!

### Tip 2: Persistent Storage

Your count is saved automatically. No need to worry about losing progress!

### Tip 3: Mobile Gestures

On mobile, the buttons are nice and large for easy tapping.

### Tip 4: Negative Numbers

Yes, you can go negative! The counter has no limits.

### Tip 5: Animation

Watch the subtle pulse animation when the value changes - it provides nice visual feedback!

## 🐛 Troubleshooting

### Counter not appearing?

- Make sure JavaScript is enabled in your browser
- Check browser console (F12) for any errors
- Refresh the page

### Value not persisting?

- Check if localStorage is enabled
- Some browsers in private/incognito mode may not persist data
- Clear browser cache and try again

### Keyboard shortcuts not working?

- Make sure the counter section is visible on screen
- Click somewhere on the page first to ensure focus
- Try clicking the counter display area

### Buttons not clickable?

- Check if any browser extensions are interfering
- Try in a different browser
- Ensure JavaScript is enabled

## 🆘 Need Help?

- 📖 Read the full documentation: `docs/COUNTER.md`
- 🔍 Check the implementation details: `IMPLEMENTATION_SUMMARY.md`
- 📋 See all features: `COUNTER_FEATURES.md`
- 💻 View the source code: `src/js/modules/counter.js`

## 🎯 Common Use Cases

### Use Case 1: Scorekeeping

Keep score for games or competitions

```
Team A: 5 points
Team B: 3 points
```

### Use Case 2: Inventory Tracking

Track items in stock

```
Items in warehouse: 147
Add delivery: +50
Items sold: -23
```

### Use Case 3: Exercise Counting

Count reps or sets

```
Push-ups: 20
Sit-ups: 30
Squats: 15
```

### Use Case 4: Tally Counter

General purpose counting

```
People entered: 47
People exited: 32
Current occupancy: 15
```

## 🎓 Learning Resources

Want to understand how it works?

1. **HTML Structure**: Check `index.html` (search for `id="counter"`)
2. **JavaScript Logic**: Read `src/js/modules/counter.js`
3. **Styling**: Look at `src/css/components.css` (counter section)
4. **Tests**: See `tests/counter.test.js` for usage examples

## 🚀 Next Steps

Now that you know the basics:

1. Try the keyboard shortcuts
2. Open DevTools and experiment with the API
3. Watch how the value persists across reloads
4. Check out the responsive design on different screen sizes

Happy counting! 🎉
