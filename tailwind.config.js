/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 96%)',
        accent: 'hsl(31, 91%, 64%)',
        primary: 'hsl(222, 63%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(220, 13%, 18%)',
        textSecondary: 'hsl(220, 13%, 38%)',
        dark: {
          bg: 'hsl(220, 13%, 8%)',
          surface: 'hsl(220, 13%, 12%)',
          surfaceHover: 'hsl(220, 13%, 16%)',
          border: 'hsl(220, 13%, 20%)',
          text: 'hsl(220, 13%, 95%)',
          textSecondary: 'hsl(220, 13%, 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px', 
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 13%, 18%, 0.1)',
        'modal': '0 12px 36px hsla(220, 13%, 18%, 0.15)',
        'dark-card': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
      }
    },
  },
  plugins: [],
}