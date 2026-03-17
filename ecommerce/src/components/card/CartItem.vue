<template>
  <div class="cart-item">
    <div class="item-info">
      <h4>{{ item.product.title }}</h4>
      <p class="item-price">{{ getFormattedPrice() }}</p>
      <p class="item-discount" v-if="item.product.discount > 0">
        Com desconto: {{ getFormattedPriceWithDiscount() }}
      </p>
    </div>
    
    <div class="item-actions">
      <div class="quantity-control">
        <button @click="decrementItem" class="qty-btn">-</button>
        <span class="quantity">{{ item.quantity }}</span>
        <button @click="incrementItem" class="qty-btn">+</button>
      </div>
      
      <button @click="removeItem" class="remove-btn">Remover</button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { type ICartItem } from '@/model/cart.model'
import type { Product } from '@/model/product.model'

export default defineComponent({
  name: 'CartItem',
  props: {
    item: {
      type: Object as PropType<ICartItem>,
      required: true
    }
  },
  emits: ['add-item', 'decrement-item', 'remove-item'],
  methods: {
    incrementItem() {
      this.$emit('add-item', this.item.product)
    },
    decrementItem() {
      this.$emit('decrement-item', this.item.product)
    },
    removeItem() {
      this.$emit('remove-item', this.item.product)
    },
    getFormattedPrice() {
      return new Intl.NumberFormat('pt-BR', { 
        style: 'currency', 
        currency: 'BRL' 
      }).format(this.item.product.price)
    },
    getFormattedPriceWithDiscount() {
      const priceWithDiscount = this.item.product.price * (1 - this.item.product.discount)
      return new Intl.NumberFormat('pt-BR', { 
        style: 'currency', 
        currency: 'BRL' 
      }).format(priceWithDiscount)
    }
  }
})
</script>

<style scoped>
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.item-info h4 {
  margin: 0 0 4px 0;
}

.item-price {
  color: #2ecc71;
  font-weight: bold;
  margin: 0;
}

.item-discount {
  color: #e74c3c;
  font-size: 0.85em;
  margin: 2px 0 0 0;
}

.item-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.qty-btn:hover {
  background: #f5f5f5;
}

.quantity {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
}

.remove-btn {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.remove-btn:hover {
  background-color: #c0392b;
}
</style>