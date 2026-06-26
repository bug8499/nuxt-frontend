// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // เพิ่มส่วนนี้
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:8000/api', // กำหนดค่าเริ่มต้นไว้ (ถ้าใน .env มี NUXT_PUBLIC_API_BASE มันจะเอาค่าใน .env มาทับให้อัตโนมัติ)
    }
  }
})
