import daisyui from 'daisyui';
import tailwindAnimate from 'tailwindcss-animated';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
    "./src/pages/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
    "./src/layouts/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"
  ],
  theme: {
    extend: {
      backgroundImage: {
        'grid-pattern': `
          linear-gradient(to right, hsl(var(--primary)/0.1) 1px, transparent 1px),
          linear-gradient(to bottom, hsl(var(--primary)/0.1) 1px, transparent 1px)
        `,
        'dot-pattern': `
          radial-gradient(hsl(var(--primary)/0.3) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid-size': '40px 40px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'slide-down': 'slideDown 0.5s ease-out forwards',
        'blob': 'blob 12s infinite',
        'blob-reverse': 'blobReverse 15s infinite',
        'float-slow': 'float 20s ease-in-out infinite',
        'float-medium': 'float 15s ease-in-out infinite',
        'float-fast': 'float 10s ease-in-out infinite',
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-slower': 'pulse 12s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 40s linear infinite',
        'spin-reverse': 'spinReverse 50s linear infinite',
        'gradient': 'gradient 12s ease infinite',
        'move-horizontal': 'moveHorizontal 30s linear infinite',
        'move-vertical': 'moveVertical 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(40px, -60px) scale(1.2)' },
          '66%': { transform: 'translate(-30px, 30px) scale(0.8)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        blobReverse: {
          '0%': { transform: 'translate(0px, 0px) scale(1) rotate(0deg)' },
          '25%': { transform: 'translate(-40px, 60px) scale(1.3) rotate(10deg)' },
          '50%': { transform: 'translate(30px, -30px) scale(0.9) rotate(-10deg)' },
          '75%': { transform: 'translate(40px, 40px) scale(1.1) rotate(5deg)' },
          '100%': { transform: 'translate(0px, 0px) scale(1) rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(3deg)' },
        },
        gradient: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
        moveHorizontal: {
          '0%': { 'background-position-x': '0' },
          '100%': { 'background-position-x': '40px' },
        },
        moveVertical: {
          '0%': { 'background-position-y': '0' },
          '100%': { 'background-position-y': '40px' },
        },
      },
    },
  },
  plugins: [daisyui, tailwindAnimate],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
}
