<template>
  <div class="flex min-h-screen w-full items-center justify-center">
    <div class="flex flex-col items-center space-y-4">
      <div
        class="animate-spin rounded-full border-4 border-primary border-t-gray-300"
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
