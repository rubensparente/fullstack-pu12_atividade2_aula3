<template>
  <article class="product-card">
    <h2>{{ product.title }}</h2>
    <p class="description">{{ product.description }}</p>
    <p class="price">{{ getFormattedPrice() }}</p>
    <p class="discount" v-if="product.discount > 0">
      {{ (product.discount * 100).toFixed(0) }}% de desconto!
    </p>
    <button @click="addToCart" class="add-btn">Adicionar ao Carrinho</button>
  </article>
</template>

<script lang="ts">
import { Product } from '@/model/product.model'
import { defineComponent, type PropType } from 'vue'

export default defineComponent({
  name: 'ProductCard',
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },
  emits: ['add-to-cart'],
  methods: {
    addToCart() {
      this.$emit('add-to-cart', this.product)
    },
    getFormattedPrice() {
      return new Intl.NumberFormat('pt-BR', { 
        style: 'currency', 
        currency: 'BRL' 
      }).format(this.product.price)
    }
  }
})
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin: 8px;
  max-width: 250px;
  background: white;
}

.description {
  color: #666;
  font-size: 0.9em;
}

.price {
  font-weight: bold;
  color: #2ecc71;
  font-size: 1.2em;
  margin: 8px 0;
}

.discount {
  color: #e74c3c;
  font-size: 0.9em;
  font-weight: bold;
}

.add-btn {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.3s;
}

.add-btn:hover {
  background-color: #2980b9;
}
</style>