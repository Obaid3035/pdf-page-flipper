<template>
  <div class="bg-secondary rounded-xl shadow-sm border border-border overflow-hidden">
    <div
      class="aspect-[3/4] bg-muted flex flex-col items-center justify-center p-6 sm:p-8 md:p-12"
    >
      <div
        class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-red-50 rounded-2xl flex items-center justify-center mb-4 sm:mb-6"
      >
        <svg
          class="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-accent"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"
          />
        </svg>
      </div>

      <div class="text-center">
        <h3 class="text-base sm:text-lg font-medium text-foreground mb-2">
          Document Preview
        </h3>
        <p class="text-xs sm:text-sm text-muted-foreground">
          PDF content will be displayed here
        </p>
      </div>
    </div>

    <div class="bg-secondary border-t border-border px-4 sm:px-6 py-3 sm:py-4">
      <div
        class="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0"
      >
        <Button
          variant="secondary"
          :disabled="currentPage === 1"
          @click="handlePreviousPage"
          class="w-full sm:w-auto"
        >
          <template #icon-left>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              ></path>
            </svg>
          </template>
          <span class="hidden sm:inline">Previous</span>
          <span class="sm:hidden">Prev</span>
        </Button>

        <div class="flex items-center space-x-2 sm:space-x-4">
          <div class="text-xs sm:text-sm text-muted-foreground">Page</div>
          <div class="flex items-center space-x-1 sm:space-x-2">
            <input
              :value="currentPage"
              @input="handlePageInput"
              type="number"
              :min="1"
              :max="totalPages"
              class="w-12 sm:w-16 px-2 py-1 text-xs sm:text-sm text-center border border-input bg-secondary text-foreground rounded focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
            <span class="text-xs sm:text-sm text-muted-foreground">of {{ totalPages }}</span>
          </div>
        </div>

        <Button
          variant="primary"
          :disabled="currentPage === totalPages"
          @click="handleNextPage"
          class="w-full sm:w-auto"
        >
          <span class="hidden sm:inline">Next</span>
          <span class="sm:hidden">Next</span>
          <template #icon-right>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </template>
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  currentPage: {
    type: Number,
    default: 1
  },
  totalPages: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['update:currentPage', 'nextPage', 'previousPage'])

const handleNextPage = () => {
  if (props.currentPage < props.totalPages) {
    emit('nextPage')
  }
}

const handlePreviousPage = () => {
  if (props.currentPage > 1) {
    emit('previousPage')
  }
}

const handlePageInput = (event) => {
  const page = parseInt(event.target.value)
  if (page >= 1 && page <= props.totalPages) {
    emit('update:currentPage', page)
  }
}
</script>