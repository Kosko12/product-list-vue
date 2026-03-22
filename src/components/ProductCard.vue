<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  onClick: {
    type: Function,
    required: true,
  },
})

const isHovered = ref(false)
const currentImageIndex = ref(0)

const currentImage = computed(() => {
  if (isHovered.value && props.product.images.length > 1) {
    return props.product.images[1]
  }
  return props.product.images[0]
})
</script>

<template>
  <article
    class="product-card"
    @click="onClick(product)"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    role="button"
    tabindex="0"
    :aria-label="`${product.name}, ${product.price}`"
    @keydown.enter="onClick(product)"
    @keydown.space.prevent="onClick(product)"
  >
    <div class="product-image-container">
      <img
        :src="currentImage"
        :alt="`${product.name} - Image ${currentImageIndex + 1}`"
        class="product-image"
        loading="lazy"
      />
      <div class="product-overlay">
        <span class="view-details">View Details</span>
      </div>
    </div>
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-price">{{ product.price }}</p>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  background: white;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.product-card:focus {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}

.product-image-container {
  position: relative;
  width: 100%;
  padding-bottom: 100%;
  overflow: hidden;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.view-details {
  color: white;
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-info {
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 8px 0;
  line-height: 1.4;
  color: #333;
  flex: 1;
}

.product-price {
  font-size: 18px;
  font-weight: 700;
  color: #0066cc;
  margin: 0;
}

@media (max-width: 768px) {
  .product-info {
    padding: 12px;
  }

  .product-name {
    font-size: 14px;
  }

  .product-price {
    font-size: 16px;
  }
}
</style>
