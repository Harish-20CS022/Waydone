module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      keyframes: {
        popUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(40px) scale(0.8)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)",
          },
        },

        floatSlow: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-25px)" },
          "100%": { transform: "translateY(0px)" },
        },
      },

      animation: {
        popUp: "popUp 0.8s ease-out forwards",
        floatSlow: "floatSlow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};