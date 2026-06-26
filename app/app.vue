<script setup lang="ts">
// เรียกใช้ Composable ของ Products
const { getAllProducts, createProduct, deleteProduct } = useProducts()
// 1. ดึงข้อมูลสินค้าทั้งหมดมาแสดงผล
// ย้ายตัวแปรจาก users เดิมมาเป็น products ให้ตรงกับข้อมูลที่ดึงมาจริง
const { data: products, pending, error, refresh } = await getAllProducts()
// 2. ฟังก์ชันทดสอบการเพิ่มสินค้า
const handleAddProduct = async () => {
  await createProduct({
    name: 'New Product Test ' + new Date().toLocaleTimeString(),
    description: 'This is a test product',
    price: 99.99,
    stock: 10
  })
  refresh() // รีเฟรชรายการข้อมูลใหม่หลังจากบันทึกเสร็จ
}
// 3. ฟังก์ชันทดสอบการลบสินค้า
const handleDelete = async (id: number) => {
  if (confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?')) {
    await deleteProduct(id)
    refresh() // รีเฟรชรายการข้อมูลหลังจากลบเสร็จ
  }
}
</script>

<template>

  <!-- <div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
  </div> -->

  <div>
    <h1>Laravel API Product CRUD (Nuxt 4)</h1>

    <!-- ปุ่มสำหรับเรียกใช้งาน handleAddProduct -->
    <button @click="handleAddProduct" style="margin-bottom: 20px; padding: 10px; cursor: pointer;">
      + เพิ่มสินค้าทดสอบ
    </button>
    <div v-if="pending">กำลังโหลดข้อมูล...</div>
    <div v-else-if="error">เกิดข้อผิดพลาด: {{ error.message }}</div>

    <!-- วนลูปแสดงข้อมูลสินค้าที่ดึงมาจาก products -->
    <ul v-else-if="products && products.length">
      <li v-for="product in products" :key="product.id" style="margin-bottom: 10px;">
        <strong>{{ product.name }}</strong> - {{ product.price }} บาท (คงเหลือ: {{ product.stock }} ชิ้น)

        <!-- ปุ่มสำหรับเรียก handleDelete โดยส่ง ID ของสินค้าไปด้วย -->
        <button @click="product.id && handleDelete(product.id)" style="margin-left: 10px; color: red; cursor: pointer;">
          ลบ
        </button>
      </li>
    </ul>

    <p v-else>ไม่มีข้อมูลสินค้า</p>
  </div>
</template>
