// const config = {
//     content: ['./src/**/*.{js,ts,jsx,tsx,css}'],
//     corePlugins: {
//         preflight: false
//     },
//     important: '#__next',
//     plugins: [require('tailwindcss-logical'), require('./src/@core/tailwind/plugin')],
//     theme: {
//         extend: {}
//     }
// };
// export default config;
import logical from 'tailwindcss-logical';
import customPlugin from './src/@core/tailwind/plugin.js';

const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css}'],
  corePlugins: {
    preflight: false,
  },
  important: '#__next',
  plugins: [logical, customPlugin],
  theme: {
    extend: {},
  },
};

export default config;

