import { ref, computed } from 'vue';
import type { PDFDocumentProxy } from 'pdfjs-dist';

export interface PdfState {
    currentPage: number
  totalPages: number
  isLoading: boolean
  isConverting: boolean
  error: string | null
  pageImages: string[]
}

export interface UsePdfLoaderOptions {
    pdfUrl?: string
  }


  export function usePdfLoader(options: UsePdfLoaderOptions = {}) {
    const { pdfUrl = '/sample.pdf' } = options;

    const state = ref<PdfState>({
        currentPage: 1,
        totalPages: 0,
        isLoading: false,
        isConverting: false,
        error: null,
        pageImages: []
    });

    const canGoNext = computed(() => state.value.currentPage < state.value.totalPages);
    const canGoPrev = computed(() => state.value.currentPage > 1);


    const loadPdf = async () => {
        try {
            state.value.isLoading = true;
            state.value.error = null;

            const pdfjsLib = await import('pdfjs-dist');
            const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
            pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl

            const loadingTask = pdfjsLib.getDocument(pdfUrl)
            const pdfDocument = await loadingTask.promise
            console.log("Pages", pdfDocument.numPages)
            state.value.totalPages = pdfDocument.numPages

            await convertPdfToImages(pdfDocument)
        } catch(err) {
            state.value.error = err instanceof Error ? err.message : 'Failed to load PDF';
            console.error('Error loading PDF:', err);
        } finally {
            state.value.isLoading = false;
        }
    }

  const convertPdfToImages = async (pdfDocument: PDFDocumentProxy) => { 

    try {
        state.value.isConverting = true;
        const images: string[] = [];
        for(let  pageNum = 1; pageNum <= state.value.totalPages; pageNum++) {
            const page = await pdfDocument.getPage(pageNum);
            const viewport = page.getViewport({ scale: 1.5});
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if(!ctx) continue;

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            const renderContext = {
                canvasContext: ctx,
                canvas: canvas,
                viewport: viewport
            }

            await page.render(renderContext).promise;

            const imageData = canvas.toDataURL('image/png', 0.95);
            images.push(imageData);
            
        }

        state.value.pageImages = images;
     } catch(err) {
        state.value.error = err instanceof Error ? err.message : 'Failed to convert PDF to images';
        console.error('Error converting PDF to images:', err);
    } finally {
        state.value.isConverting = false;
    }
  }



  const retryLoad = async () => {
    await loadPdf();
  }

  return {
    state,
    canGoNext,
    canGoPrev,
    loadPdf,
    retryLoad,
 
  }

}