<template>
  <header class="header">
    <div class="header__left">
      <a href="#" class="header__logo">
        <picture>
          <source srcset="/assets/images/Logo.webp" type="image/webp" />
          <img
            class="header__logo_img"
            src="/assets/images/Logo.png"
            alt="AnyQuery logo"
          />
        </picture>
      </a>

      <button type="button" class="header__catalog_btn">Каталог</button>
    </div>

    <button
      v-show="!isMobileSearchActive"
      type="button"
      class="header__search-icon"
      aria-label="Открыть поиск"
      @click="openMobileSearch"
    >
      <img
        src="/assets/icons/icon-search-general.svg"
        alt=""
        aria-hidden="true"
      />
    </button>

    <button
      type="button"
      class="header__search-arrow"
      :class="{ visible: isMobileSearchActive }"
      aria-label="Закрыть поиск"
      @click="closeMobileSearch"
    >
      <img src="/assets/icons/icon-arrow.svg" alt="" aria-hidden="true" />
    </button>

    <div
      class="header__background-block"
      :class="{ visible: isMobileSearchActive }"
    ></div>

    <form
      @click="focusOnSearch()"
      class="header__search"
      :class="{ visible: isMobileSearchActive }"
      role="search"
    >
      <img
        src="/assets/icons/icon-search-general.svg"
        alt=""
        aria-hidden="true"
        class="header__search-badge"
      />

      <input
        v-model="query"
        ref="searchInput"
        class="header__search_input"
        type="search"
        placeholder="Поиск по 100 000 товаров"
      />

      <button
        v-if="query.length"
        type="button"
        class="header__search_clear-button"
        aria-label="Очистить"
        @click="clearQuery()"
        @mouseenter="isClearHovered = true"
        @mouseleave="isClearHovered = false"
      >
        <IconCrossCircle
          class="header__search_clear-icon"
          :is-hovered="isClearHovered"
        />
      </button>

      <button
        v-if="query.length"
        type="submit"
        class="header__search_submit"
        @click.prevent
      >
        Найти
      </button>
    </form>

    <img
      src="/assets/icons/icon-burger-menu.svg"
      alt=""
      aria-hidden="true"
      class="header__burger-menu"
    />

    <nav class="header__nav">
      <a href="#" class="header__nav_link">Информация о компании</a>
      <a href="#" class="header__nav_link">Контакты</a>
      <a href="#" class="header__nav_link">Полезные ссылки</a>
    </nav>
  </header>
</template>

<script setup>
import { ref } from "vue";
import IconCrossCircle from "@/components/icons/icon-cross-circle.vue";

const query = ref("");
const isClearHovered = ref(false);

function clearQuery() {
  query.value = "";
}

const searchInput = ref(null);
function focusOnSearch() {
  searchInput.value?.focus();
}

const isMobileSearchActive = ref(false);

function openMobileSearch() {
  isMobileSearchActive.value = true;
}

function closeMobileSearch() {
  isMobileSearchActive.value = false;
  clearQuery();
}
</script>

<style scoped lang="scss">
@use "@/assets/styles/utils/mixins" as *;

.header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  width: 100%;
  padding: 8px 0;
  background-color: var(--color-white);

  @include md {
    padding: 12px 0;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  &__logo_img {
    display: none;
    height: 48px;
    width: auto;
    flex-shrink: 0;

    @include xl {
      display: block;
    }
  }

  &__catalog_btn {
    font-size: 14px;
    font-weight: 500;
    padding: 15.5px 24px;

    border: 1px solid var(--color-accent);
    background-color: var(--color-white);
    border-radius: 8px;
    cursor: pointer;

    transition: background-color 0.15s ease, color 0.15s ease;

    &:hover {
      color: var(--color-white);
      background-color: var(--color-brand);
    }
  }

  &__background-block {
    position: absolute;
    display: none;
    inset: 0;
    z-index: 10;

    background-color: var(--color-white);

    @include sm {
      display: none;
    }

    &.visible {
      display: block;

      @include sm {
        display: none;
      }
    }
  }

  &__search-arrow {
    position: absolute;
    display: none;
    z-index: 50;

    width: 20px;
    height: 20px;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);

    border: none;
    padding: 0;
    background: none;
    cursor: pointer;

    &.visible {
      display: block;

      @include sm {
        display: none;
      }
    }
  }

  &__search {
    display: none;
    position: relative;
    flex: 1 1 auto;

    align-items: center;
    gap: 14px;

    height: 50px;

    margin: 0 0 0 52px;
    border: 1px solid #d7dce3;
    border-radius: 10px;
    background: var(--color-white);

    transition: border-color 0.15s ease, box-shadow 0.15s ease;

    @include sm {
      display: flex;
      height: 46px;
      margin: 0;
      padding: 0 4px 0 40px;
    }

    &:hover {
      border-color: var(--color-accent);
    }

    &:focus-within {
      border-color: var(--color-accent);
    }

    &.visible {
      position: absolute;
      display: flex;
      top: 0;
      right: 0;
      left: 0;
      z-index: 20;

      border: 0;
      border-radius: 0;
      border-bottom: 1px solid;
      border-color: var(--color-border);

      @include sm {
        display: flex;
        position: relative;
        border-radius: 10px;
      }

      &:focus-visible {
        border-color: var(--color-accent);
      }

      &:focus-within {
        border-color: var(--color-accent);
      }
    }

    &_input {
      position: relative;
      display: block;
      width: 100%;

      font-size: 16px;
      padding-top: 10px;

      flex: 1;
      border: none;
      outline: none;
      color: var(--color-font-main);

      @include sm {
        padding-top: 0;
        position: relative;
      }

      &::placeholder {
        color: #5a5a5a;
      }

      &::-webkit-search-decoration,
      &::-webkit-search-cancel-button,
      &::-webkit-search-results-button,
      &::-webkit-search-results-decoration {
        display: none;
      }

      &::-moz-search-clear {
        display: none;
      }
    }

    &_clear-button {
      border-radius: 50%;

      display: flex;
      align-items: center;
      justify-content: center;

      border: none;
      cursor: pointer;
      padding: 0;
      background: none;
    }

    &_clear-icon {
      margin-top: 4px;
      width: 20px;
      height: 20px;

      @include sm {
        margin-top: 0;
      }
    }

    &_submit {
      font-size: 16px;
      line-height: 14px;
      font-weight: 400;
      padding: 12px 16px;

      background: var(--color-brand);
      color: var(--color-white);
      border: none;
      border-radius: 5px;
      cursor: pointer;

      transition: background-color 0.15s ease;

      @include sm {
        font-size: 14px;
        line-height: 14px;
        font-weight: 700;
      }

      &:hover {
        background: #2f76ff;
      }
    }
  }

  &__burger-menu {
    display: block;
    width: 20px;

    @include lg {
      display: none;
    }
  }

  &__search-icon {
    position: relative;
    display: block;
    width: 22px;
    margin-left: auto;

    border: none;
    padding: 0;
    background: none;
    cursor: pointer;

    @include sm {
      display: none;
    }
  }

  &__search-badge {
    display: none;
    position: absolute;
    left: 12px;
    width: 18px;
    height: 18px;
    opacity: 0.6;

    @include sm {
      display: block;
    }
  }

  &__nav {
    display: none;
    align-items: center;
    gap: 24px;

    @include lg {
      display: flex;
    }
  }

  &__nav_link {
    font-size: 14px;
    color: #393939;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.15s ease;

    &:hover {
      color: var(--color-accent);
    }
  }
}
</style>
