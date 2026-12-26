import dads from "@digital-go-jp/tailwind-theme-plugin";

const palette = dads.config.theme.extend.colors;

/**
 * デジタル庁デザインシステム（DADS）のトークンを土台にする。
 * 色はキーカラーとSOSの赤の2色だけにし、ほかは無彩色（solid-gray）を使う
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        key: palette.cyan,
        sos: palette.red,
      },
      fontFamily: {
        sans: ['"Noto Sans JP Variable"', '"Noto Sans JP"', "sans-serif"],
      },
    },
  },
  plugins: [dads],
};
