import dads from "@digital-go-jp/tailwind-theme-plugin";

const palette = dads.config.theme.extend.colors;

/**
 * デジタル庁デザインシステム（DADS）のトークンを土台にする。
 * 色はキーカラー・SOSの赤・家族の黄色だけにし、文字や枠線にもキーカラーの濃淡を使う
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        key: palette.cyan,
        sos: palette.red,
        family: palette.yellow,
      },
      fontFamily: {
        sans: ['"Noto Sans JP Variable"', '"Noto Sans JP"', "sans-serif"],
      },
    },
  },
  plugins: [dads],
};
