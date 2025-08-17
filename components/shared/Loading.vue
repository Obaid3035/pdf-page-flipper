<template>
  <div class="flex min-h-screen w-full items-center justify-center">
    <div class="flex flex-col items-center space-y-4">
      <div
        class="spinner"
        :class="[sizeClass]"
      />
      <p v-if="text" class="text-sm text-gray-600">{{ text }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';

  const props = withDefaults(
    defineProps<{
      text?: string;
      size?: 'sm' | 'md' | 'lg';
    }>(),
    {
      text: '',
      size: 'md',
    }
  );

  const sizeClass = computed(() => {
    switch (props.size) {
      case 'sm':
        return 'h-6 w-6';
      case 'lg':
        return 'h-12 w-12';
      default:
        return 'h-8 w-8';
    }
  });
</script>

<style scoped>
.spinner {
  border: 4px solid #3b82f6; 
  border-top: 4px solid #d1d5db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
