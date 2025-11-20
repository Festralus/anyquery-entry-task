<template>
  <div class="page">
    <AppHeader />

    <main class="page__main">
      <Catalog />
    </main>
  </div>
</template>

<script setup>
import AppHeader from "@/components/layout/AppHeader.vue";
import Catalog from "@/views/catalog.vue";
</script>

<style scoped lang="scss">
.page {
  &__main {
    padding: 24px 0;
    overflow: hidden;
  }
}
</style>
