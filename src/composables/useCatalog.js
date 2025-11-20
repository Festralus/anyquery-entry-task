import { ref, computed, onMounted } from "vue";

export function useCatalog() {
  const items = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  async function loadCatalog() {
    try {
      isLoading.value = true;
      error.value = null;

      const response = await fetch("/database/products.json");

      if (!response.ok) {
        throw new Error("Проблема соединения с сервером");
      }

      const data = await response.json();
      items.value = data.products || [];
    } catch (err) {
      console.error(err);
      error.value = "Ошибка загрузки каталога";
    } finally {
      isLoading.value = false;
    }
  }

  const count = computed(() => items.value.length);

  onMounted(() => {
    loadCatalog();
  });

  return {
    items,
    count,
    isLoading,
    error,
  };
}
