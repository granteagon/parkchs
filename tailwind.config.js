module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "primary": "#13ec37",
        "background-light": "#f6f8f6",
        "background-dark": "#102213",
      },
      fontFamily: {
        "display": ["PublicSans_400Regular"],
        "display-medium": ["PublicSans_500Medium"],
        "display-semibold": ["PublicSans_600SemiBold"],
        "display-bold": ["PublicSans_700Bold"],
        "display-extrabold": ["PublicSans_800ExtraBold"],
        "display-black": ["PublicSans_900Black"],
      },
    },
  },
  plugins: [],
}