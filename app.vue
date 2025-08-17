<template>
  <Loading v-if="state.isLoading || state.isConverting" text="Loading PDF..." size="lg" />
  <Error 
      v-if="state.error"
      :error="state.error"
      @retry="retryLoad"
    />

  <div v-if="!state.isLoading && !state.isConverting && !state.error" class="min-h-screen bg-background flex flex-col">
    <Header :current-page="state.currentPage" :total-pages="state.totalPages" />

    <main class="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-12">
      <div class="w-full max-w-2xl xl:max-w-none">
        <PDFViewer 
          ref="pdfViewerRef"
          :current-page="state.currentPage" 
          :total-pages="state.totalPages"
          :page-images="state.pageImages"
          @next-page="handleNextPage"
          @previous-page="handlePreviousPage"
          @update:current-page="handleJumpToPage"
          :can-go-next="canGoNext"
          :can-go-prev="canGoPrev"
        />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { usePdfLoader } from '~/composabiles/usePdfLoader';
import { usePageFlip } from '~/composabiles/usePageFlip';
import { useKeyboardNavigation } from '~/composabiles/useKeyboardNavigation';

const pdfUrl = '/sample.pdf';
const pdfViewerRef = ref()

const {
  state,
  loadPdf,
  canGoNext,
  canGoPrev, 
  retryLoad,
} = usePdfLoader({
  pdfUrl
})

onMounted( async() => {
  if(pdfUrl) {
    await loadPdf();
  }
});

const pageFlipContainer = computed(() => pdfViewerRef.value?.pageFlipContainer)

const { flipNext, flipPrev, flipToPage } = usePageFlip(
  pageFlipContainer,
  state,
  (page: number) => {
    state.value.currentPage = page;
  }
)

const handlePreviousPage = () => {
  flipPrev()
}

const handleNextPage = () => {
  flipNext()
}

const handleJumpToPage = (page: number) => {
  flipToPage(page)
}

const handleFirstPage = () => {
  flipToPage(1)
}

const handleLastPage = () => {
  flipToPage(state.value.totalPages)
}

const isKeyboardEnabled = computed(() => 
  !state.value.isLoading && !state.value.isConverting && !state.value.error
)

useKeyboardNavigation({
  onNext: handleNextPage,
  onPrevious: handlePreviousPage,
  onFirstPage: handleFirstPage,
  onLastPage: handleLastPage,
  canGoNext: canGoNext,
  canGoPrev: canGoPrev,
  enabled: isKeyboardEnabled
})
</script>
