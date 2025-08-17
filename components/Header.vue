<template>
  <header class="bg-secondary border-b border-border px-4 sm:px-6 py-3 sm:py-4">
    <div class="max-w-4xl mx-auto flex items-center justify-between">
      <h1 class="text-base sm:text-lg font-medium text-primary">Document Viewer</h1>
      <div class="flex items-center space-x-2 sm:space-x-3">
        <span class="text-xs sm:text-sm text-muted-foreground">Page {{ currentPage }} of {{ totalPages }}</span>
        <div class="w-px h-3 sm:h-4 bg-border"></div>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  currentPage: {
    type: Number,
    default: 1
  },
  totalPages: {
    type: Number,
    default: 1
  }
})
</script>