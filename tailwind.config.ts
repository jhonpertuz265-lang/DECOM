import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ipuc:"#034A8F", oro:"#FAB800", decom:"#0A1AF0", mar:"#0575B5",
      tinta:"#13203A", humo:"#F4F6F9", linea:"#DDE2EA" },
    fontFamily: { sans:["var(--font-ui)","system-ui","sans-serif"] } } },
  plugins: [],
} satisfies Config;
