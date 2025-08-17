import { onMounted, onUnmounted, type Ref } from 'vue'

export interface UseKeyboardNavigationOptions {
  onNext?: () => void
  onPrevious?: () => void
  onFirstPage?: () => void
  onLastPage?: () => void
  canGoNext?: Ref<boolean> | boolean
  canGoPrev?: Ref<boolean> | boolean
  enabled?: Ref<boolean> | boolean
}

export function useKeyboardNavigation(options: UseKeyboardNavigationOptions = {}) {
  const {
    onNext,
    onPrevious,
    onFirstPage,
    onLastPage,
    canGoNext = true,
    canGoPrev = true,
    enabled = true
  } = options

  const handleKeyDown = (event: KeyboardEvent) => {
    const isEnabled = typeof enabled === 'object' ? enabled.value : enabled
    const canNext = typeof canGoNext === 'object' ? canGoNext.value : canGoNext
    const canPrev = typeof canGoPrev === 'object' ? canGoPrev.value : canGoPrev

    if (!isEnabled) return

    const target = event.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
      return
    }

    switch (event.key) {
      case 'ArrowRight':
      case ' ':
        event.preventDefault()
        if (canNext && onNext) {
          onNext()
        }
        break
      
      case 'ArrowLeft':
        event.preventDefault()
        if (canPrev && onPrevious) {
          onPrevious()
        }
        break
      
      case 'Home':
        event.preventDefault()
        if (onFirstPage) {
          onFirstPage()
        }
        break
      
      case 'End':
        event.preventDefault()
        if (onLastPage) {
          onLastPage()
        }
        break
    }
  }

  onMounted(() => {
    document.addEventListener('keydown', handleKeyDown)
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeyDown)
  })

  return {
    handleKeyDown
  }
}
