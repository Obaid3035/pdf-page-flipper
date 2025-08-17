import type { PdfState } from "./usePdfLoader";
import type { PageFlip } from "page-flip";

export interface PageFlipOptions {
    width?: number
    height?: number
    flippingTime?: number
    showCover?: boolean
    pageMode?: 'single' | 'double'
    useMouseEvents?: boolean
    swipeDistance?: number
    showPageCorners?: boolean
}


export function usePageFlip(containerRef: Ref<HTMLElement | undefined>, pdfState: Ref<PdfState>, onPageChange: (page: number) => void) {
    const pageFlip = ref<PageFlip>();
    const isInitialized = ref(false)

  const defaultOptions: PageFlipOptions = {
    width: (window && 'innerWidth' in window && window.innerWidth <= 430)  ? 450 : 600,
    height: 800,
    flippingTime: 400,
    showCover: true,
    pageMode: 'double',
    useMouseEvents: true,
    swipeDistance: 30,
    showPageCorners: true,
  }

  const initializePageFlip = async (container: HTMLElement, images: string[], options: PageFlipOptions = {}) => {
    if (images.length === 0) {
      console.warn('No PDF images available. Load PDF first.')
      return
    }

    try {
      const { PageFlip } = await import('page-flip')
      
      const config = { ...defaultOptions, ...options }

      pageFlip.value = new PageFlip(container, config)
      pageFlip.value.loadFromImages(images)
      
      pageFlip.value.on('flip', (e: any) => {
        const newPage = e.data + 1
        if (onPageChange) {
          onPageChange(newPage)
        }
      })
      
      isInitialized.value = true
    } catch (err) {
      console.error('Failed to initialize page-flip:', err)
      throw new Error('Failed to initialize page flip')
    }
  }

  const flipNext = () => {
    if (pageFlip.value && pdfState.value.currentPage < pdfState.value.totalPages) {
      pageFlip.value.flipNext()
    }
  }

  const flipPrev = () => {
    if (pageFlip.value && pdfState.value.currentPage > 1) {
      pageFlip.value.flipPrev()
    }
  }
  const flipToPage = (pageNumber: number) => {
    if (pageFlip.value && pageNumber >= 1 && pageNumber <= pdfState.value.totalPages) {
      const pageIndex = pageNumber - 1
      pageFlip.value.flip(pageIndex)
    }
  }

  watch(
    [() => pdfState.value.pageImages.length, containerRef],
    async ([imagesCount, container]) => {
      if (imagesCount > 0 && container && !isInitialized.value) {
        try {
          await initializePageFlip(container, pdfState.value.pageImages)
        } catch (err) {
          console.error('Failed to initialize page flip:', err)
        }
      }
    },
    { immediate: true }
  )

  watch(
    () => pdfState.value.currentPage,
    (newPage) => {
      if (pageFlip.value && isInitialized.value) {
        const currentPageFlip = pageFlip.value.getCurrentPageIndex() + 1
        if (newPage !== currentPageFlip) {
          flipToPage(newPage)
        }
      }
    }
  )

  onUnmounted(() => {
    if (pageFlip.value) {
      pageFlip.value.destroy()
      isInitialized.value = false
    }
  })

  return {
    pageFlip: readonly(pageFlip),
    isInitialized: readonly(isInitialized),
    flipNext,
    flipPrev,
    flipToPage,
    initializePageFlip
  }
}