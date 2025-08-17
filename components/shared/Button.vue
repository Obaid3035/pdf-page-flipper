<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
    v-bind="$attrs"
  >
    <svg
      v-if="loading"
      class="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>

    <slot name="icon-left" v-if="!loading" />

    <span v-if="$slots.default">
      <slot />
    </span>

    <slot name="icon-right" v-if="!loading" />
  </button>
</template>

<script setup>
  defineEmits(['click']);

  const props = defineProps({
    variant: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'ghost', 'danger'].includes(value),
    },
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['sm', 'md', 'lg'].includes(value),
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    block: {
      type: Boolean,
      default: false,
    },
  });

  const buttonClasses = computed(() => {
    const classes = [
      'inline-flex items-center justify-center gap-2 font-medium text-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',

      {
        'px-3 py-1.5 text-xs': props.size === 'sm',
        'px-4 py-2 text-sm': props.size === 'md',
        'px-6 py-3 text-base': props.size === 'lg',
      },

      {
        'bg-primary text-primary-foreground border border-primary hover:bg-primary/90 focus:ring-primary/50 rounded-lg':
          props.variant === 'primary',

        'bg-secondary text-secondary-foreground border border-border hover:bg-muted focus:ring-ring/50 rounded-lg':
          props.variant === 'secondary',

        'bg-transparent text-secondary-foreground hover:bg-muted focus:ring-ring/50 rounded-lg':
          props.variant === 'ghost',

        'bg-red-600 text-white border border-red-600 hover:bg-red-700 focus:ring-red-500/50 rounded-lg':
          props.variant === 'danger',
      },

      {
        'w-full': props.block,
      },
    ];

    return classes;
  });
</script>
