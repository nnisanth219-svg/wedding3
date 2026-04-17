/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.css',
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          DEFAULT: '#3730A3',
          deep: '#1E1B4B',
          mid: '#4338CA',
          light: '#6366F1',
        },
        coral: {
          DEFAULT: '#F43F5E',
          light: '#FB7185',
          soft: '#FDA4AF',
          dim: '#E11D48',
        },
        charcoal: {
          DEFAULT: '#1F2937',
          mid: '#374151',
          light: '#4B5563',
          soft: '#6B7280',
        },
        cream: {
          DEFAULT: '#FAFAF9',
          dim: '#F5F5F4',
          deep: '#E7E5E4',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Work Sans"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '1.5rem',
        '5xl': '2rem',
      },
    },
  },
  plugins: [],
};