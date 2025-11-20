<template>
  <section class="product-list">
    <p v-if="!products || products.length === 0" class="product-list__empty">
      Нет товаров по выбранным фильтрам
    </p>

    <div v-else class="product-list__grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        class="product-list__item"
      />
    </div>
  </section>
</template>

<script setup>
import ProductCard from "./ProductCard.vue";

defineProps({
  products: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped lang="scss">
@use "@/assets/styles/utils/mixins" as *;

.product-list {
  &__empty {
    font-size: 14px;
    color: var(--color-font-second);
    padding: 24px 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(165px, 1fr));
    gap: 12px;

    @include md {
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    }

    @include lg {
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    }

    @include xl {
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    }
  }
}
</style>
