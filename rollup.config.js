import babel from 'rollup-plugin-babel';
import { terser } from 'rollup-plugin-terser';

export default {
  input: 'src/js/main.js',
  output: {
    file: 'dist/js/main.min.js',
    format: 'iife',
    name: 'testdito100App',
    sourcemap: true
  },
  plugins: [
    babel({
      exclude: 'node_modules/**',
      configFile: './babel.config.cjs'
    })
    // terser(), // Commented out due to compatibility issue with ES modules
  ]
};
