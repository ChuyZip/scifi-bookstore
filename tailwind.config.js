/**
 * Tokens del design system "Starlight Archive".
 * Copiados del tailwind.config que genera el prototipo de Stitch (es el mismo en las 7 pantallas),
 * así las clases del prototipo (bg-surface-container, text-secondary-fixed, font-title-md, etc.)
 * funcionan igual al pasar cada code.html a JSX.
 * @type {import('tailwindcss').Config}
 */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: "#2b031c",
        error: "#ffb4ab",
        "error-container": "#93000a",
        "inverse-on-surface": "#4e203b",
        "inverse-primary": "#a03a5c",
        "inverse-surface": "#ffd8e9",
        "on-background": "#ffd8e9",
        "on-error": "#690005",
        "on-error-container": "#ffdad6",
        "on-primary": "#63062e",
        "on-primary-container": "#e16d8f",
        "on-primary-fixed": "#3f001a",
        "on-primary-fixed-variant": "#812244",
        "on-secondary": "#00391d",
        "on-secondary-container": "#7fc896",
        "on-secondary-fixed": "#00210e",
        "on-secondary-fixed-variant": "#00522c",
        "on-surface": "#ffd8e9",
        "on-surface-variant": "#dbc0c5",
        "on-tertiary": "#063636",
        "on-tertiary-container": "#709a99",
        "on-tertiary-fixed": "#002020",
        "on-tertiary-fixed-variant": "#234d4d",
        outline: "#a38b8f",
        "outline-variant": "#554246",
        primary: "#ffb1c4",
        "primary-container": "#5c0029",
        "primary-fixed": "#ffd9e0",
        "primary-fixed-dim": "#ffb1c4",
        secondary: "#8dd7a3",
        "secondary-container": "#00552d",
        "secondary-fixed": "#a8f3bd",
        "secondary-fixed-dim": "#8dd7a3",
        surface: "#2b031c",
        "surface-bright": "#592944",
        "surface-container": "#3a0f29",
        "surface-container-high": "#471a34",
        "surface-container-highest": "#53253f",
        "surface-container-low": "#350b25",
        "surface-container-lowest": "#240017",
        "surface-dim": "#2b031c",
        "surface-tint": "#ffb1c4",
        "surface-variant": "#53253f",
        tertiary: "#a3cfce",
        "tertiary-container": "#003131",
        "tertiary-fixed": "#bfebea",
        "tertiary-fixed-dim": "#a3cfce"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "space-xs": "0.25rem",
        "space-md": "1rem",
        "space-sm": "0.5rem",
        "margin-mobile": "1.25rem",
        margin: "4rem",
        gutter: "1.5rem",
        "space-xl": "2.5rem",
        "space-lg": "1.5rem",
        "gutter-mobile": "1rem"
      },
      fontFamily: {
        "body-lg": [
          "Inter",
          "sans-serif"
        ],
        "body-md": [
          "Inter",
          "sans-serif"
        ],
        "body-sm": [
          "Inter",
          "sans-serif"
        ],
        "headline-lg": [
          "Space Grotesk",
          "sans-serif"
        ],
        "headline-lg-mobile": [
          "Space Grotesk",
          "sans-serif"
        ],
        "headline-md": [
          "Space Grotesk",
          "sans-serif"
        ],
        "headline-sm": [
          "Space Grotesk",
          "sans-serif"
        ],
        "headline-xl": [
          "Space Grotesk",
          "sans-serif"
        ],
        "headline-xl-mobile": [
          "Space Grotesk",
          "sans-serif"
        ],
        "label-md": [
          "Space Grotesk",
          "sans-serif"
        ],
        "label-sm": [
          "Space Grotesk",
          "sans-serif"
        ],
        "title-lg": [
          "Space Grotesk",
          "sans-serif"
        ],
        "title-md": [
          "Space Grotesk",
          "sans-serif"
        ]
      },
      fontSize: {
        "body-lg": [
          "18px",
          {
            lineHeight: "28px",
            fontWeight: "400"
          }
        ],
        "body-md": [
          "15px",
          {
            lineHeight: "24px",
            fontWeight: "400"
          }
        ],
        "body-sm": [
          "13px",
          {
            lineHeight: "20px",
            fontWeight: "400"
          }
        ],
        "headline-lg": [
          "44px",
          {
            lineHeight: "52px",
            letterSpacing: "-0.015em",
            fontWeight: "600"
          }
        ],
        "headline-lg-mobile": [
          "28px",
          {
            lineHeight: "36px",
            letterSpacing: "0em",
            fontWeight: "600"
          }
        ],
        "headline-md": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.01em",
            fontWeight: "600"
          }
        ],
        "headline-sm": [
          "24px",
          {
            lineHeight: "32px",
            fontWeight: "500"
          }
        ],
        "headline-xl": [
          "64px",
          {
            lineHeight: "72px",
            letterSpacing: "-0.02em",
            fontWeight: "700"
          }
        ],
        "headline-xl-mobile": [
          "36px",
          {
            lineHeight: "44px",
            letterSpacing: "-0.01em",
            fontWeight: "700"
          }
        ],
        "label-md": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.08em",
            fontWeight: "600"
          }
        ],
        "label-sm": [
          "10px",
          {
            lineHeight: "14px",
            letterSpacing: "0.12em",
            fontWeight: "700"
          }
        ],
        "title-lg": [
          "20px",
          {
            lineHeight: "28px",
            fontWeight: "600"
          }
        ],
        "title-md": [
          "16px",
          {
            lineHeight: "24px",
            letterSpacing: "0.02em",
            fontWeight: "500"
          }
        ]
      }
    },
  },
  plugins: [],
};
