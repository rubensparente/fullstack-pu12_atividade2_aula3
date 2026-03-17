<script lang="ts">
import { Product } from './model/product.model'
import { Cart } from './model/cart.model'
import ProductCard from './components/card/ProductCard.vue'
import CartItem from './components/card/CartItem.vue'

export default {
  name: 'App',
  data() {
    return {
      cart: new Cart(),
      products: [
        new Product('1', 'Guitarra Stratocaster', '22 trastes, corpo em mogno', 200, 0.05),
        new Product('2', 'Guitarra Les Paul', '22 trastes, corpo maciço', 250, 0.1),
        new Product('3', 'Violão Acústico', '6 cordas de nylon, tampo de cedro', 150, 0),
        new Product('4', 'Corda de Guitarra', 'Corda .010, nylon', 10, 0.1),
        new Product('5', 'Amplificador', '15 watts, com overdrive', 180, 0.15),
        new Product('6', 'Pedal de Distorção', 'Pedal de efeito para guitarra', 45, 0)
      ]
    }
  },
  computed: {
    totalItems(): number {
      return this.cart.getTotalItems()
    },
    formattedTotalPrice(): string {
      return this.cart.getTotalPrice()
    }
  },
  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product)
    },
    decrementFromCart(product: Product) {
      this.cart.decrementItem(product)
    },
    removeFromCart(product: Product) {
      this.cart.removeItem(product)
    }
  },
  components: { ProductCard, CartItem }
}
</script>

<template>
  <div class="app">
    <header class="header">
      <h1>🎸 Minha Loja de Música</h1>
      <p class="header-subtitle">Os melhores instrumentos e acessórios</p>
    </header>

    <div class="container">
      <!-- Lista de Produtos -->
      <section class="products-section">
        <h2>Produtos Disponíveis</h2>
        <div class="products-grid">
          <ProductCard 
            v-for="product in products" 
            :key="product.id"
            :product="product" 
            @add-to-cart="addToCart" 
          />
        </div>
      </section>

      <!-- Carrinho de Compras -->
      <aside class="cart-section">
        <h2>🛒 Carrinho de Compras</h2>
        
        <div v-if="cart.list.length === 0" class="empty-cart">
          <p>Seu carrinho está vazio</p>
          <span>Adicione produtos para começar</span>
        </div>
        
        <div v-else>
          <div class="cart-items">
            <CartItem 
              v-for="item in cart.list" 
              :key="item.product.id"
              :item="item"
              @add-item="addToCart"
              @decrement-item="decrementFromCart"
              @remove-item="removeFromCart"
            />
          </div>
          
          <div class="cart-summary">
            <div class="summary-row">
              <span>Total de itens:</span>
              <strong>{{ totalItems }}</strong>
            </div>
            <div class="summary-row total">
              <span>Preço final:</span>
              <strong>{{ formattedTotalPrice }}</strong>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app {
  min-height: 100vh;
  background-color: #f5f5f5;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  background: linear-gradient(135deg, #2c3e50, #3498db);
  color: white;
  padding: 30px 20px;
  text-align: center;
  margin-bottom: 30px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.header h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
}

.header-subtitle {
  font-size: 1.1em;
  opacity: 0.9;
}

.container {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

.products-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.products-section h2 {
  margin-bottom: 20px;
  color: #2c3e50;
}

.products-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: flex-start;
}

.cart-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 20px;
}

.cart-section h2 {
  margin-bottom: 20px;
  color: #2c3e50;
}

.empty-cart {
  text-align: center;
  color: #999;
  padding: 40px 0;
}

.empty-cart p {
  font-size: 1.2em;
  margin-bottom: 8px;
}

.empty-cart span {
  font-size: 0.9em;
}

.cart-items {
  max-height: 400px;
  overflow-y: auto;
  margin-bottom: 20px;
  padding-right: 8px;
}

.cart-items::-webkit-scrollbar {
  width: 6px;
}

.cart-items::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.cart-items::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}

.cart-items::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.cart-summary {
  border-top: 2px solid #eee;
  padding-top: 20px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 1.1em;
}

.summary-row.total {
  font-size: 1.3em;
  color: #2c3e50;
  border-top: 1px solid #eee;
  padding-top: 10px;
  margin-top: 10px;
  font-weight: bold;
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
  }
  
  .cart-section {
    position: static;
  }
}
</style>