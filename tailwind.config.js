module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // ✅ This is correct
  ],
  theme: {
    extend: {
      width: {
        '180': '45rem', 
      },
      colors: {
        neutralDark: '#606270',
      },
    },
  },
  plugins: [],
}
