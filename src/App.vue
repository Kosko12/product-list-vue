<script setup>
import { ref } from 'vue'
import products from './data/products'
import ProductCard from '@/components/ProductCard.vue'
import ProductModal from '@/components/ProductModal.vue'

const selected = ref(null)

const openModal = (product) => {
  selected.value = product
}

const closeModal = () => {
  selected.value = null
}
</script>

<template>
  <main class="app-container">
    <header class="app-header">
      <h1>Product Catalog</h1>
      <p>Browse our collection of 16 premium products</p>
    </header>

    <section v-if="products.length > 0" class="product-grid" aria-label="Product catalog">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        :onClick="openModal"
        @keydown.esc="closeModal"
      />
    </section>

    <ProductModal v-if="selected" :product="selected" :onClose="closeModal" />
  </main>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f8f9fa;
}

.app-container {
  min-height: 100vh;
  padding: 20px;
}

.app-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 20px 0;
}

.app-header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 10px;
}

.app-header p {
  font-size: 1.1rem;
  color: #6c757d;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 480px) and (max-width: 767px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 479px) {
  .app-container {
    padding: 15px;
  }

  .app-header h1 {
    font-size: 2rem;
  }

  .app-header p {
    font-size: 1rem;
  }

  .product-grid {
    gap: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
