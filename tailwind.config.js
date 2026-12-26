import dads from "@digital-go-jp/tailwind-theme-plugin";

const palette = dads.config.theme.extend.colors;

/**
 * デジタル庁デザインシステム（DADS）のトークンを土台にする。
 * 色は用途の名前で使い、パレットとの対応はここだけで決める
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        key: palette.cyan,
        sos: palette.red,
        approach: palette.orange,
        success: palette.green,
        family: palette.blue,
      },
      fontFamily: {
        sans: ['"Noto Sans JP Variable"', '"Noto Sans JP"', "sans-serif"],
      },
    },
  },
  plugins: [dads],
};
