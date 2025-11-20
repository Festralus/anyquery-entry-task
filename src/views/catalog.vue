<template>
  <section class="catalog">
    <aside class="catalog__sidebar">
      <FiltersSidebar
        v-model:category="selectedCategory"
        v-model:price-from="priceFrom"
        v-model:price-to="priceTo"
        v-model:brands="selectedBrands"
        v-model:colors="selectedColors"
        v-model:discount="discountFilter"
        v-model:bestseller="bestsellerFilter"
        v-model:in-stock="inStockFilter"
        :brand-options="brandOptions"
        :color-options="colorOptions"
        :category-options="categoryOptions"
        @reset="resetAllFilters"
      />
    </aside>

    <div class="catalog__content">
      <div v-if="isLoading">Загрузка…</div>
      <div v-else-if="error">{{ error }}</div>
      <div v-else>
        <ProductList :products="filteredProducts" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCatalog } from "@/composables/useCatalog";

import FiltersSidebar from "@/components/catalog/FiltersSidebar.vue";
import ProductList from "@/components/catalog/ProductList.vue";

const { items, isLoading, error } = useCatalog();

const selectedCategory = ref(null);
const priceFrom = ref(null);
const priceTo = ref(null);
const selectedBrands = ref([]);
const selectedColors = ref([]);
const discountFilter = ref(null);
const bestsellerFilter = ref(null);
const inStockFilter = ref(null);

const brandOptions = computed(() => {
  const set = new Set();
  items.value.forEach((item) => item.brand && set.add(item.brand));
  return Array.from(set).sort();
});

const colorOptions = computed(() => {
  const set = new Set();
  items.value.forEach((item) => item.color && set.add(item.color));
  return Array.from(set).sort();
});

const categoryOptions = computed(() => {
  const map = new Map();

  items.value.forEach((item) => {
    if (!item.category) return;
    if (!map.has(item.category)) {
      map.set(item.category, 1);
    } else {
      map.set(item.category, map.get(item.category) + 1);
    }
  });

  return Array.from(map.entries()).map(([name, count]) => ({
    id: name,
    name,
    count,
  }));
});

const filteredProducts = computed(() => {
  if (!items.value.length) return [];

  return items.value.filter((product) => {
    if (selectedCategory.value && product.category !== selectedCategory.value) {
      return false;
    }

    if (
      selectedBrands.value.length &&
      !selectedBrands.value.includes(product.brand)
    ) {
      return false;
    }

    if (
      selectedColors.value.length &&
      !selectedColors.value.includes(product.color)
    ) {
      return false;
    }

    const from =
      priceFrom.value !== null && priceFrom.value !== ""
        ? Number(priceFrom.value)
        : null;
    const to =
      priceTo.value !== null && priceTo.value !== ""
        ? Number(priceTo.value)
        : null;

    if (from !== null && product.price < from) return false;
    if (to !== null && product.price > to) return false;

    if (discountFilter.value !== null) {
      const hasDiscount = product.discount != null && product.discount > 0;
      if (discountFilter.value === true && !hasDiscount) return false;
      if (discountFilter.value === false && hasDiscount) return false;
    }

    if (bestsellerFilter.value !== null) {
      if (bestsellerFilter.value !== product.is_bestseller) {
        return false;
      }
    }

    if (inStockFilter.value !== null) {
      const inStock = !product.is_out_of_stock;
      if (inStockFilter.value !== inStock) return false;
    }

    return true;
  });
});

function resetAllFilters() {
  selectedCategory.value = null;
  priceFrom.value = null;
  priceTo.value = null;
  selectedBrands.value = [];
  selectedColors.value = [];
  discountFilter.value = null;
  bestsellerFilter.value = null;
  inStockFilter.value = null;
}
</script>

<style scoped lang="scss">
.catalog {
  display: flex;
  gap: 24px;

  &__sidebar {
    flex-shrink: 0;
  }

  &__content {
    flex: 1 1 auto;
  }
}
</style>
