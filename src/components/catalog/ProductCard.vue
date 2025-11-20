<template>
  <article
    class="product-card"
    :class="{ 'product-card--disabled': product?.is_out_of_stock }"
  >
    <div v-if="product?.is_bestseller" class="product-card__badge">
      <span class="product-card__badge-text">Хит продаж</span>
      <img
        src="/assets/icons/icon-fire.svg"
        alt=""
        class="product-card__badge-icon"
        aria-hidden="true"
      />
    </div>

    <div class="product-card__image-wrap">
      <img
        :src="getImageSrc(product)"
        :alt="product?.name || 'Товар'"
        class="product-card__image"
        @error="handleImageError"
      />

      <div v-if="product?.discount" class="product-card__discount">
        {{ product.discount }}%
      </div>
    </div>

    <div class="product-card__content">
      <p v-if="product?.brand" class="product-card__brand">
        {{ product.brand }}
      </p>

      <a href="#" class="product-card__name">
        {{ product?.name || "Название товара" }}
      </a>

      <div v-if="product?.price != null" class="product-card__price-block">
        <span class="product-card__price">
          {{ formatPrice(product.price) }} ₽
        </span>

        <span v-if="product.old_price" class="product-card__old-price">
          {{ formatPrice(product.old_price) }} ₽
        </span>
      </div>

      <button
        v-if="product && !product.is_out_of_stock"
        class="product-card__btn product-card__btn_buy"
        type="button"
      >
        Купить
      </button>

      <button
        v-else
        class="product-card__btn product-card__btn_notify"
        type="button"
      >
        Сообщить о поступлении
      </button>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  product: {
    type: Object,
    default: () => ({}),
  },
});

function getImageSrc(product) {
  if (product && product.image_url) {
    return `/assets/images/${product.image_url}`;
  }
  return "/assets/images/placeholder.webp";
}

function handleImageError(event) {
  event.target.onerror = null;
  event.target.src = "/assets/images/placeholder.png";
}

function formatPrice(value) {
  return Number(value).toLocaleString("ru-RU");
}
</script>

<style scoped lang="scss">
.product-card {
  font-family: "PT Sans", sans-serif;
  position: relative;
  display: flex;

  flex-direction: column;
  padding: 0;
  border-radius: 4px;
  background: var(--color-white);
  border: 1px solid transparent;
  transition: box-shadow 0.15s ease, transform 0.15s ease;

  &:hover {
    border-color: transparent;
    box-shadow: 0 6px 18px rgba(0, 16, 80, 0.1);
    transform: translateY(-2px);
    cursor: pointer;
  }

  &--disabled {
    .product-card__image-wrap,
    .product-card__image {
      opacity: 0.5;
    }
  }

  &__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 3;
    padding: 8px;
    border-radius: 4px;
    background: var(--color-white);
    border: 1px solid #f2f2f2;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;
    color: #002f7a;
  }

  &__badge-icon {
    width: 18px;
    height: 18px;
  }

  &__image-wrap {
    position: relative;
    width: 100%;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f4f6ff;
    border-radius: 4px 4px 0 0;
    overflow: hidden;
  }

  &__image {
    width: 82px;
    object-fit: contain;
    transition: transform 0.25s ease;

    .product-card:hover & {
      transform: scale(1.36);
    }
  }

  &__discount {
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding: 4px 10px;
    border-radius: 4px;
    background: var(--color-brand);
    color: var(--color-white);
    font-weight: 600;
    font-size: 12px;
  }

  &__content {
    display: flex;
    flex-direction: column;
    padding: 16px 16px 14px;
    flex: 1;
  }

  &__brand {
    margin-bottom: 4px;
    font-size: 12px;
    color: var(--color-font-second);
  }

  &__name {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 1.3;
    color: #000;
    text-decoration: none;

    &:hover {
      text-decoration: none;
    }

    .product-card:hover & {
      color: #005cd6;
    }
  }

  &__price-block {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 12px;
  }

  &__price {
    font-size: 16px;
    font-weight: 600;
  }

  &__old-price {
    font-size: 13px;
    color: var(--color-font-second);
    text-decoration: line-through;
  }

  &__btn {
    margin-top: auto;
    height: 40px;
    border-radius: 4px;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__btn_buy {
    width: 75px;
    border: 1px solid var(--color-brand);
    font-weight: 700;

    background-color: var(--color-white);
    color: var(--color-brand);
    transition: background-color 0.15s ease, color 0.15s ease;

    &:hover {
      color: var(--color-white);
      background-color: var(--color-brand);
      cursor: pointer;
    }
  }

  &__btn_notify {
    width: 100%;
    border: 1px solid #d5d5e0;
    font-weight: 700;
    background: var(--color-white);
    color: var(--color-font-second);
    transition: background-color 0.15s ease, color 0.15s ease;

    &:hover {
      background: #f4f4f8;
      cursor: pointer;
    }
  }
}
</style>
