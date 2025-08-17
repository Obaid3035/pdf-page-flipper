<template>
  <div class="min-h-screen bg-background flex flex-col">
    <Header :current-page="currentPage" :total-pages="totalPages" />

    <main class="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-12">
      <div class="w-full max-w-2xl">
        <PDFViewer 
          :current-page="currentPage" 
          :total-pages="totalPages"
          @next-page="nextPage"
          @previous-page="previousPage"
          @update:current-page="goToPage"
        />

        <div class="mt-4 sm:mt-6 flex justify-center">
          <div class="bg-secondary rounded-lg border border-border p-1 flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              @click="zoomOut"
              :disabled="zoomLevel <= 50"
              class="p-1 sm:p-2"
            >
              <svg
                class="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20 12H4"
                ></path>
              </svg>
            </Button>
            <span class="px-2 sm:px-3 py-1 text-xs sm:text-sm text-foreground select-none"
              >{{ zoomLevel }}%</span
            >
            <Button
              variant="ghost"
              size="sm"
              @click="zoomIn"
              :disabled="zoomLevel >= 200"
              class="p-1 sm:p-2"
            >
              <svg
                class="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 4v16m8-8H4"
                ></path>
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
const pdfUrl = '/sample.pdf';
const autoLoad = true;

const pageFlipContainer = ref<HTMLDivElement>();
const jumpToPage = ref<number>();

const currentPage = ref(1);
const totalPages = ref(0);
const isLoading = ref(false);
const isConverting = ref(false);
const error = ref<string | null>(null);
const pageFlip = ref<PageFlip>();
const pageImages = ref<string[]>([]);

const canGoNext = computed(() => currentPage.value <totalPages.value);
const canGoPrev = computed(() => currentPage.value > 1);

const zoomLevel = ref(100);

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
  }
};

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
};

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

const zoomIn = () => {
  if (zoomLevel.value < 200) {
    zoomLevel.value += 25;
  }
};

const zoomOut = () => {
  if (zoomLevel.value > 50) {
    zoomLevel.value -= 25;
  }
};

onMounted(() => {
  const handleKeydown = (event) => {
    if (event.key === 'ArrowLeft') {
      previousPage();
    } else if (event.key === 'ArrowRight') {
      nextPage();
    }
  };

  window.addEventListener('keydown', handleKeydown);

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown);
  });
});
</script>
