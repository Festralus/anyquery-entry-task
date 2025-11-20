<template>
  <div class="filter-category">
    <h3 class="filter-category__title">Категории</h3>

    <ul class="filter-category__list">
      <li
        v-for="category in categories"
        :key="category.id"
        class="filter-category__item"
      >
        <button
          class="filter-category__button"
          :class="{ active: category.id === modelValue }"
          @click="selectCategory(category.id)"
        >
          <span class="filter-category__name">{{ category.name }}</span>

          <span class="filter-category__count">
            {{ category.count }}
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: [String, null],
  categories: Array,
});

const emit = defineEmits(["update:modelValue"]);

function selectCategory(id) {
  emit("update:modelValue", id === props.modelValue ? null : id);
}
</script>

<style scoped lang="scss">
.filter-category {
  &__title {
    margin-bottom: 12px;

    font-size: 16px;
    line-height: 1.3;
    font-weight: 600;
    text-align: left;
    color: var(--color-font-main);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__item {
    list-style: none;
  }

  &__button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: 8px;

    padding: 6px 12px;

    background: transparent;
    border: none;
    border-radius: 8px;

    cursor: pointer;

    font-size: 14px;
    line-height: 1.4;
    color: var(--color-font-main);

    transition: background-color 0.15s ease, color 0.15s ease;

    &:hover {
      color: var(--color-accent);
    }

    &.active {
      background-color: var(--color-font-bg);
    }
  }

  &__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__count {
    flex-shrink: 0;

    font-size: 12px;
    line-height: 1.3;
    color: var(--color-font-second);
  }
}
</style>
