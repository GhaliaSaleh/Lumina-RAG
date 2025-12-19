/** @type {import('tailwindcss').Config} */
export default {
  // content: هنا نحدد الملفات التي مسموح لنا استخدام كلاسات Tailwind فيها
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // أي ملف ينتهي بهذه الصيغ داخل مجلد src
  ],
  theme: {
    extend: {}, // هنا يمكننا إضافة ألواننا الخاصة لاحقاً
  },
  plugins: [],
}