/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        licorice: '#242424',
        caf_noir: '#303030',
        butterscotch: '#f05454',
        butterscotch_light: '#00b4d8',
        papaya_whip: '#e4f0f0',
        alabaster: '#ccd8d8',
        eerie_black: '#242424',
        jet: '#303030',
        sky_blue: '#48cce4',
        coral_dark: '#cc2424',
        highlight: '#fcf000',
        amber_alpha: '#00b4d817',
        red: '#f05454',
      },
      boxShadow: {
        shadowDark: '0 0 35px 0 #30303066',
      },
      fontFamily: {
        primary: '"Cormorant Garamond", serif',
        secondary: '"Montserrat", sans-serif',
      },
      transitionTimingFunction: {
        inExpo: 'cubic-bezier(0.22, 0.37, 1, 1)',
      },
      keyframes: {
        fadeInDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },

        bouncing: {
          '0%, 100%': { transform: 'translateY(-25%)' },
          '50%': { transform: 'translateY(0)' },
        }
      },
      animation: {
        fadeInDown: 'fadeInDown 500ms ease-in-out 0s 1 running',

        bouncing: 'bouncing 12s linear infinite',
      },
      screens: {
        xs: "480px",
        sm: "635px",
        md: "1000px",
        lg: "1200px",
        xl: "1400px",
        xxl: "1600px",
      },
    },
  }
}