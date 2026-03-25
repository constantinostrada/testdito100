# testdito100

A modern, production-ready HTML/CSS/JavaScript boilerplate project built with best practices and modern web standards.

## 🚀 Features

- **Modern HTML5** with semantic markup and accessibility features
- **CSS Custom Properties** with a comprehensive design system
- **ES6+ JavaScript** with modular architecture
- **Responsive Design** with mobile-first approach
- **Production Build Tools** with PostCSS, Rollup, and Babel
- **Code Quality Tools** with ESLint and Prettier
- **Testing Setup** with Jest and jsdom
- **Development Server** with live reload
- **SEO Optimized** with meta tags and semantic structure
- **Accessibility** compliant with WCAG guidelines

## 📁 Project Structure

```
testdito100/
├── assets/                 # Static assets
│   └── favicon.ico         # Favicon
├── src/                    # Source files
│   ├── css/                # Stylesheets
│   │   ├── main.css        # Main stylesheet
│   │   └── components.css  # Component-specific styles
│   └── js/                 # JavaScript files
│       ├── main.js         # Main application entry point
│       └── modules/        # JavaScript modules
│           ├── navigation.js   # Navigation functionality
│           ├── forms.js        # Form handling
│           └── utils.js        # Utility functions
├── tests/                  # Test files
│   ├── setup.js           # Jest setup
│   └── utils.test.js      # Example tests
├── dist/                  # Build output (generated)
├── index.html             # Main HTML file
├── package.json           # Project dependencies and scripts
├── .eslintrc.json         # ESLint configuration
├── .prettierrc            # Prettier configuration
├── postcss.config.js      # PostCSS configuration
├── rollup.config.js       # Rollup bundler configuration
├── jest.config.js         # Jest test configuration
├── babel.config.js        # Babel transpiler configuration
├── .gitignore             # Git ignore rules
└── README.md              # Project documentation
```

## 🛠️ Development Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   This will start a local server at `http://localhost:3000` with live reload.

## 📝 Available Scripts

### Development

- `npm run dev` - Start development server with live reload
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

### Testing

- `npm test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

### Build

- `npm run build` - Build project for production
- `npm run build:css` - Build and optimize CSS
- `npm run build:js` - Build and bundle JavaScript
- `npm run clean` - Clean build directory

## 🏗️ Build Process

The project uses modern build tools to optimize code for production:

- **PostCSS** with Autoprefixer for CSS processing
- **Rollup** for JavaScript bundling and tree-shaking
- **Babel** for JavaScript transpilation
- **Terser** for JavaScript minification

Build output goes to the `dist/` directory:

- `dist/css/main.min.css` - Minified and prefixed CSS
- `dist/js/main.min.js` - Bundled and minified JavaScript

## 🎨 CSS Architecture

The project uses a scalable CSS architecture with:

- **CSS Custom Properties** for consistent theming
- **BEM methodology** for class naming
- **Mobile-first** responsive design
- **Accessibility** features built-in
- **Print styles** for better printing experience

### CSS Custom Properties

Key CSS variables are defined in `:root`:

- Color palette (`--primary-color`, `--secondary-color`, etc.)
- Typography scale (`--font-size-*`, `--font-weight-*`)
- Spacing system (`--spacing-*`)
- Layout breakpoints (`--breakpoint-*`)

## 🧩 JavaScript Architecture

Modern ES6+ JavaScript with a modular structure:

- **ES Modules** for better code organization
- **Class-based architecture** for maintainability
- **Event delegation** for performance
- **Debouncing and throttling** for smooth interactions
- **Accessibility** features integrated

### Main Modules

1. **App** (`main.js`) - Main application controller
2. **Navigation** - Mobile menu and smooth scrolling
3. **FormHandler** - Form validation and submission
4. **Utils** - Common utility functions

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- Color contrast compliance
- Reduced motion support

## 📱 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🧪 Testing

The project includes a comprehensive testing setup:

- **Jest** for unit testing
- **jsdom** for DOM testing
- **Coverage reporting** with lcov and html formats
- **Mock utilities** for localStorage, fetch, etc.

Run tests with:

```bash
npm test
```

## 🔧 Configuration

### ESLint

JavaScript linting with modern ES6+ rules and best practices.

### Prettier

Code formatting with consistent style rules.

### PostCSS

CSS processing with autoprefixer for cross-browser compatibility.

### Babel

JavaScript transpilation for older browser support.

## 🚀 Deployment

1. **Build the project:**

   ```bash
   npm run build
   ```

2. **Deploy the files:**
   - Upload `index.html`, `dist/`, `assets/`, and `src/` to your web server
   - Configure your server to serve `index.html` for the root route

### Static Hosting

Perfect for deployment on:

- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have any questions or need help, please:

1. Check the documentation
2. Search existing issues
3. Create a new issue with details

---

**Happy coding! 🎉**
