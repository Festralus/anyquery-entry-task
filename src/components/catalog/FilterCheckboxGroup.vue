<template>
  <div class="filter-checkbox">
    <h3 v-if="title" class="filter-checkbox__title">
      {{ title }}
    </h3>

    <ul class="filter-checkbox__list">
      <li
        v-for="option in normalizedOptions"
        :key="option.id || option.value"
        class="filter-checkbox__item"
      >
        <label class="filter-checkbox__label">
          <input
            class="filter-checkbox__input"
            type="checkbox"
            :value="option.value"
            v-model="innerValue"
          />

          <span class="filter-checkbox__box" aria-hidden="true"></span>

          <span class="filter-checkbox__text">
            {{ option.label }}
          </span>

          <span
            v-if="option.count !== null && option.count !== undefined"
            class="filter-checkbox__count"
          >
            {{ option.count }}
          </span>
        </label>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: String,
  modelValue: {
    type: Array,
    default: () => [],
  },
  options: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["update:modelValue"]);

const innerValue = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const normalizedOptions = computed(() =>
  props.options.map((option) => normalizeOption(option))
);

function normalizeOption(option) {
  if (typeof option === "string") {
    return {
      id: option,
      value: option,
      label: option,
      count: null,
    };
  }

  return {
    id: option.id || option.value || option.label,
    value: option.value || option.label,
    label: option.label || option.value,
    count: option.count ?? null,
  };
}
</script>

<style scoped lang="scss">
.filter-checkbox {
  &__title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--color-font-main);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__item {
    list-style: none;
  }

  &__label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 4px 2px;
    border-radius: 4px;
  }

  &__input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  &__box {
    width: 20px;
    height: 20px;
    border-radius: 3px;
    border: 1px solid var(--color-border);
    background-color: var(--color-white);
    flex-shrink: 0;
    position: relative;
    transition: border-color 0.15s ease, background-color 0.15s ease;

    &::after {
      content: "";
      position: absolute;
      top: 0px;
      right: 0px;
      bottom: 0px;
      left: 1.5px;

      margin: auto;
      width: 11px;
      background-image: url("/assets/icons/icon-checkbox-checked.svg");
      background-position: center;
      background-repeat: no-repeat;
      background-size: contain;
      opacity: 0;
      transform: scale(0.4);
      transition: opacity 0.15s ease, transform 0.15s ease;
    }
  }

  &__label:hover &__box {
    border-color: var(--color-brand);
  }

  &__input:checked + &__box {
    border-color: var(--color-brand);
    background-color: var(--color-brand);

    &::after {
      opacity: 1;
      transform: scale(1);
    }
  }

  &__text {
    flex: 1 1 auto;
  }

  &__count {
    font-size: 12px;
    color: var(--color-font-second);
  }
}
</style>
