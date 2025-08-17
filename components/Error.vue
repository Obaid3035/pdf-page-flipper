<template>
    <div class="flex min-h-screen w-full items-center justify-center">
      <div class="flex flex-col items-center space-y-4">
        <p class="text-red-500 border border-red-500 rounded-md p-4 font-bold">{{ error }}</p>
      <Button
        @click="onRetry"
      >
        Retry
      </button>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
import Button from './shared/Button.vue';

  interface Props {
    error: string
  }
  
 
  
  defineProps<Props>()
  const emit = defineEmits()
  
  const onRetry = () => emit('retry')
  </script>
  