import { createVuetify } from "vuetify";
import { aliases, mdi } from 'vuetify/iconsets/mdi'



export const vuetify = createVuetify({
  
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: "minimal",
    themes: {
      minimal: {
        dark: false,
        colors: {
          primary: "#111111",
          secondary: "#6b7280",
          surface: "#ffffff",
          background: "#f9fafb",
          success: "#4b5563",
          warning: "#9ca3af",
          error: "#374151",
          info: "#6b7280",
        },
      },
    },
  },
  
});
