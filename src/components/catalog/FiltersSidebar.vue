<template>
  <aside class="filters">
    <section class="filters__block">
      <FilterCategoryList
        v-model="innerCategory"
        :categories="categoryOptions"
      />
    </section>

    <section class="filters__block">
      <FilterRange
        title="Цена"
        v-model:from="innerPriceFrom"
        v-model:to="innerPriceTo"
      />
    </section>

    <section class="filters__block">
      <div class="filters__header">
        <h3 class="filters__title">Бренд</h3>

        <button class="filters__clear" type="button" @click="resetFilters">
          Очистить
        </button>
      </div>

      <div class="filters__search">
        <span class="filters__search-icon"></span>

        <input
          v-model="brandSearch"
          type="text"
          class="filters__search-input"
          placeholder="Поиск"
        />

        <button
          v-if="brandSearch"
          class="filters__search-reset"
          type="button"
          @click="brandSearch = ''"
          aria-label="Очистить"
          @mouseenter="isClearHovered = true"
          @mouseleave="isClearHovered = false"
        >
          <IconCrossCircle :is-hovered="isClearHovered" />
        </button>
      </div>

      <FilterCheckboxGroup
        v-if="filteredBrandOptions.length > 0"
        v-model="innerBrands"
        :options="filteredBrandOptions"
      />
      <div v-else class="filters__search_no-results">
        <p>Нет результатов</p>
      </div>
    </section>

    <section class="filters__block">
      <h3 class="filters__title">Цвет</h3>
      <FilterCheckboxGroup v-model="innerColors" :options="colorOptions" />
    </section>

    <section class="filters__block">
      <h3 class="filters__title">Со скидкой</h3>
      <div class="filters__radio-group">
        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="discount"
            :checked="innerDiscount === null"
            @change="innerDiscount = null"
          />
          <span>Не важно</span>
        </label>

        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="discount"
            :checked="innerDiscount === true"
            @change="innerDiscount = true"
          />
          <span>Да</span>
        </label>

        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="discount"
            :checked="innerDiscount === false"
            @change="innerDiscount = false"
          />
          <span>Нет</span>
        </label>
      </div>
    </section>

    <section class="filters__block">
      <h3 class="filters__title">Бестселлер</h3>
      <div class="filters__radio-group">
        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="bestseller"
            :checked="innerBestseller === null"
            @change="innerBestseller = null"
          />
          <span>Не важно</span>
        </label>

        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="bestseller"
            :checked="innerBestseller === true"
            @change="innerBestseller = true"
          />
          <span>Да</span>
        </label>

        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="bestseller"
            :checked="innerBestseller === false"
            @change="innerBestseller = false"
          />
          <span>Нет</span>
        </label>
      </div>
    </section>

    <section class="filters__block">
      <h3 class="filters__title">В наличии</h3>
      <div class="filters__radio-group">
        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="in-stock"
            :checked="innerInStock === null"
            @change="innerInStock = null"
          />
          <span>Не важно</span>
        </label>

        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="in-stock"
            :checked="innerInStock === true"
            @change="innerInStock = true"
          />
          <span>Да</span>
        </label>

        <label class="filters__radio">
          <input
            class="filters__radio-input"
            type="radio"
            name="in-stock"
            :checked="innerInStock === false"
            @change="innerInStock = false"
          />
          <span>Нет</span>
        </label>
      </div>
    </section>
  </aside>
</template>

<script setup>
import { computed, ref } from "vue";
import FilterCategoryList from "./FilterCategoryList.vue";
import FilterRange from "./FilterRange.vue";
import FilterCheckboxGroup from "./FilterCheckboxGroup.vue";
import IconCrossCircle from "@/components/icons/icon-cross-circle.vue";

const props = defineProps({
  category: String,
  priceFrom: [Number, String, null],
  priceTo: [Number, String, null],
  brands: Array,
  colors: Array,
  discount: [Boolean, null],
  bestseller: [Boolean, null],
  inStock: [Boolean, null],
  categoryOptions: Array,
  brandOptions: Array,
  colorOptions: Array,
});

const emit = defineEmits([
  "update:category",
  "update:priceFrom",
  "update:priceTo",
  "update:brands",
  "update:colors",
  "update:discount",
  "update:bestseller",
  "update:inStock",
  "reset",
]);

const innerCategory = computed({
  get: () => props.category,
  set: (v) => emit("update:category", v),
});

const innerPriceFrom = computed({
  get: () => props.priceFrom,
  set: (v) => emit("update:priceFrom", v),
});

const innerPriceTo = computed({
  get: () => props.priceTo,
  set: (v) => emit("update:priceTo", v),
});

const innerBrands = computed({
  get: () => props.brands,
  set: (v) => emit("update:brands", v),
});

const innerColors = computed({
  get: () => props.colors,
  set: (v) => emit("update:colors", v),
});

const innerDiscount = computed({
  get: () => props.discount,
  set: (v) => emit("update:discount", v),
});

const innerBestseller = computed({
  get: () => props.bestseller,
  set: (v) => emit("update:bestseller", v),
});

const innerInStock = computed({
  get: () => props.inStock,
  set: (v) => emit("update:inStock", v),
});

const brandSearch = ref("");
const isClearHovered = ref(false);

const filteredBrandOptions = computed(() => {
  if (!brandSearch.value.trim()) return props.brandOptions;

  const q = brandSearch.value.trim().toLowerCase();

  return props.brandOptions.filter((option) => {
    const label =
      typeof option === "string" ? option : option.label ?? option.value ?? "";

    return String(label).toLowerCase().includes(q);
  });
});

function resetFilters() {
  emit("update:category", null);
  emit("update:priceFrom", null);
  emit("update:priceTo", null);
  emit("update:brands", []);
  emit("update:colors", []);
  emit("update:discount", null);
  emit("update:bestseller", null);
  emit("update:inStock", null);
  brandSearch.value = "";
  emit("reset");
}
</script>

<style scoped lang="scss">
@use "@/assets/styles/utils/mixins" as *;

.filters {
  display: none;
  flex-direction: column;
  gap: 16px;
  width: 280px;
  padding: 16px 16px 24px;
  background-color: var(--color-white);
  border-radius: 12px;

  @include lg {
    display: block;
  }

  &__block {
    padding-bottom: 12px;

    &:not(:last-of-type) {
      margin-bottom: 8px;
    }
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  &__title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 14px;
    text-align: center;
    color: var(--color-font-main);
  }

  &__clear {
    padding: 0;
    border: none;
    background: none;
    font-size: 12px;
    line-height: 1;
    color: #aaaaaa;
    cursor: pointer;
    text-decoration-line: underline;

    &:hover {
      color: #333333;
    }
  }

  &__search {
    position: relative;
    width: 100%;
    margin-bottom: 8px;

    &_no-results {
      margin-top: 20px;
      text-align: center;
    }
  }

  &__search-input {
    width: 100%;
    padding: 14px 34px 14px 34px;
    border-radius: 8px;
    border: 1px solid #c4c4d0;
    font-size: 14px;
    font-weight: 400;
    color: #333333;
    background: var(--color-white);
    &:focus,
    &:focus-visible {
      outline: none;
      border: 1px solid #7397f5;
    }
    &::placeholder {
      color: #b6b6b6;
    }
  }

  &__search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    background-image: url("/assets/icons/icon-search-brand.svg");
    background-repeat: no-repeat;
    background-size: contain;
    pointer-events: none;
  }

  &__search-reset {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    padding: 0;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  &__search-reset-icon {
    display: block;
  }

  &__radio-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__radio {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    cursor: pointer;

    &-input {
      appearance: none;
      -webkit-appearance: none;
      -moz-appearance: none;

      width: 18px;
      height: 18px;
      border-radius: 50%;

      border: 1px solid #000000;
      background-color: transparent;
      box-shadow: 0 0 0 0 var(--color-white);

      display: inline-block;
      flex-shrink: 0;

      transition: background-color 0.15s ease, box-shadow 0.15s ease;

      cursor: pointer;

      &:checked {
        background-color: #2563eb;
        border-color: #000000;
      }
      &:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.4);
      }
    }
  }
}
</style>
