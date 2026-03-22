<script setup>
import { ref, watch, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
})

const currentImageIndex = ref(0)

const currentImage = computed(() => {
  if (!props.product || !props.product.images || props.product.images.length === 0) {
    return ''
  }
  return props.product.images[currentImageIndex.value]
})

const handleKeydown = (event) => {
  if (!props.product || !props.product.images || props.product.images.length === 0) return

  if (event.key === 'ArrowLeft') {
    currentImageIndex.value =
      (currentImageIndex.value - 1 + props.product.images.length) % props.product.images.length
  } else if (event.key === 'ArrowRight') {
    currentImageIndex.value = (currentImageIndex.value + 1) % props.product.images.length
  }
}

watch(
  () => props.product,
  (newValue) => {
    if (newValue && newValue.images && newValue.images.length > 0) {
      currentImageIndex.value = 0
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  },
  { immediate: true },
)

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="product"
      class="modal-overlay"
      @click="onClose"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`product-${product.id}-name`"
      @keydown.esc="onClose"
    >
      <div class="modal-content" @click.stop role="document" @keydown.esc="onClose">
        <button
          class="close-button"
          @click="onClose"
          aria-label="Close product details"
          type="button"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div class="modal-layout">
          <div class="gallery-section">
            <div class="main-image-container">
              <img
                v-if="currentImage"
                :src="currentImage"
                :alt="`${product.name} - Image ${currentImageIndex + 1}`"
                class="main-image"
              />
              <div v-else class="image-placeholder">No image available</div>
            </div>
            <div
              v-if="product.images && product.images.length > 0"
              class="thumbnail-container"
              role="tablist"
            >
              <button
                v-for="(image, index) in product.images"
                :key="index"
                class="thumbnail"
                :class="{ active: currentImageIndex === index }"
                @click="currentImageIndex = index"
                :aria-selected="currentImageIndex === index"
                :aria-label="`View image ${index + 1} of ${product.name}`"
                role="tab"
                type="button"
              >
                <img
                  :src="image"
                  :alt="`${product.name} thumbnail ${index + 1}`"
                  class="thumbnail-image"
                />
              </button>
            </div>
          </div>

          <div class="product-details">
            <h2 :id="`product-${product.id}-name`" class="product-title">
              {{ product.name }}
            </h2>

            <div class="product-meta">
              <div class="price-section">
                <span class="price-label">Price:</span>
                <span class="price">{{ product.price }}</span>
              </div>

              <div class="code-section">
                <span class="code-label">Product Code:</span>
                <span class="product-code">{{ product.code }}</span>
              </div>

              <div class="delivery-section">
                <span class="delivery-label">Delivery Time:</span>
                <span class="delivery-time">{{ product.delivery }}</span>
              </div>
            </div>

            <div class="product-description">
              <h3>Description</h3>
              <p>
                {{ product.name }} is a high-quality product designed to meet your everyday needs.
                Crafted with attention to detail and using premium materials, this item offers both
                style and functionality. Perfect for any occasion, it combines durability with
                modern design.
              </p>
            </div>

            <div class="product-features">
              <h3>Features</h3>
              <ul>
                <li>Premium quality materials</li>
                <li>Modern and stylish design</li>
                <li>Durable and long-lasting</li>
                <li>Perfect for everyday use</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 12px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.close-button {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #666;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.close-button:hover {
  background-color: #f0f0f0;
  color: #333;
}

.close-button:focus {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}

.modal-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  padding: 32px;
}

.gallery-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.main-image-container {
  position: relative;
  padding-bottom: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: #f8f8f8;
}

.main-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-container {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 0;
}

.thumbnail {
  border: 2px solid transparent;
  border-radius: 4px;
  padding: 4px;
  cursor: pointer;
  background: none;
  flex-shrink: 0;
  transition: border-color 0.2s ease;
}

.thumbnail:hover {
  border-color: #0066cc;
}

.thumbnail.active {
  border-color: #0066cc;
}

.thumbnail:focus {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}

.image-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f8f8;
  color: #666;
  font-size: 16px;
}

.thumbnail-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 2px;
  display: block;
}

.product-details {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.product-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  color: #333;
  line-height: 1.2;
}

.product-meta {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-section,
.code-section,
.delivery-section {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-label,
.code-label,
.delivery-label {
  font-weight: 600;
  color: #666;
  min-width: 120px;
}

.price {
  font-size: 24px;
  font-weight: 700;
  color: #0066cc;
}

.product-code {
  font-family: monospace;
  font-weight: 600;
  color: #333;
}

.delivery-time {
  color: #28a745;
  font-weight: 600;
}

.product-description,
.product-features {
  border-top: 1px solid #eee;
  padding-top: 16px;
}

.product-description h3,
.product-features h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 12px 0;
  color: #333;
}

.product-description p {
  margin: 0;
  line-height: 1.6;
  color: #666;
}

.product-features ul {
  margin: 0;
  padding-left: 20px;
  color: #666;
}

.product-features li {
  margin-bottom: 8px;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .modal-layout {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 24px;
  }

  .product-title {
    font-size: 24px;
  }

  .price {
    font-size: 20px;
  }

  .thumbnail-image {
    width: 50px;
    height: 50px;
  }

  .price-label,
  .code-label,
  .delivery-label {
    min-width: 100px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .modal-overlay {
    padding: 10px;
  }

  .modal-layout {
    padding: 16px;
    gap: 16px;
  }

  .product-title {
    font-size: 20px;
  }

  .price {
    font-size: 18px;
  }
}
</style>
