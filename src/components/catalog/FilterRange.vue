<template>
  <div class="filter-range">
    <h3 v-if="title" class="filter-range__title">
      {{ title }}
    </h3>

    <div class="filter-range__inputs">
      <div class="filter-range__field">
        <input
          type="text"
          class="filter-range__input"
          placeholder="от"
          :value="innerFrom"
          @input="onInputFrom"
        />
      </div>

      <span class="filter-range__divider">—</span>

      <div class="filter-range__field">
        <input
          type="text"
          class="filter-range__input"
          placeholder="до"
          :value="innerTo"
          @input="onInputTo"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, defineProps, defineEmits } from "vue";

const props = defineProps({
  title: {
    type: String,
    default: "Цена",
  },
  from: {
    type: [Number, String, null],
    default: null,
  },
  to: {
    type: [Number, String, null],
    default: null,
  },
});

const emit = defineEmits(["update:from", "update:to"]);

const innerFrom = computed({
  get: () => props.from,
  set: (value) => emit("update:from", value),
});

const innerTo = computed({
  get: () => props.to,
  set: (value) => emit("update:to", value),
});

function normalizeInput(value) {
  return value.replace(/[^\d]/g, "");
}

function onInputFrom(event) {
  innerFrom.value = normalizeInput(event.target.value);
}

function onInputTo(event) {
  innerTo.value = normalizeInput(event.target.value);
}
</script>

<style scoped lang="scss">
.filter-range {
  &__title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--color-font-main);
  }

  &__inputs {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__field {
    flex: 1 1 auto;
  }

  &__input {
    width: 100%;
    padding: 6px 10px;

    border: 1px solid #c4c4d0;
    border-radius: 6px;

    font-size: 14px;
    color: var(--color-font-main);

    transition: border-color 0.15s ease, background-color 0.15s ease;

    &:focus {
      border-color: var(--color-font-hover);
      background-color: var(--color-font-bg);
      outline: none;
    }

    &::placeholder {
      color: var(--color-font-second);
    }
  }

  &__divider {
    color: var(--color-font-second);
    font-size: 10px;
  }
}
</style>
