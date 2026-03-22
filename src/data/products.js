// src/data/products.js
const products = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: `${(i + 1) * 10} USD`,
  code: `CODE-${i + 1}`,
  delivery: '2-3 days',
  images: [
    `https://picsum.photos/300/200?random=${i}`,
    `https://picsum.photos/300/200?random=${i + 20}`,
    `https://picsum.photos/300/200?random=${i + 40}`,
  ],
}))

export default products
