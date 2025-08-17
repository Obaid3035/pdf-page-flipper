# PDF Page Flipper 📄

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Build & Deploy

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview

# Generate static site
pnpm generate
```

## 🏗️ Architecture

### Project Structure

```
pdf-page-flipper/
├── app.vue                 # Main application component
├── components/             # Vue components
│   ├── PDFViewer.vue      # PDF display and navigation
│   ├── Header.vue         # Page header with info
│   ├── Error.vue          # Error display component
│   ├── Loading.vue        # Loading state component
│   └── shared/            # Reusable UI components
│       ├── Button.vue     # Custom button component
│       └── Loading.vue    # Loading spinner
├── composabiles/          # Vue composables
│   ├── usePdfLoader.ts    # PDF loading and processing
│   ├── usePageFlip.ts     # Page flip animation logic
│   └── useKeyboardNavigation.ts # Keyboard event handling
├── assets/                # Static assets
│   └── style/
│       └── main.css       # Global styles and Tailwind config
├── public/                # Public assets
│   └── sample.pdf         # Sample PDF for testing
└── nuxt.config.ts         # Nuxt configuration
```

### Core Components

#### `usePdfLoader.ts`
- **Purpose**: Handles PDF loading, processing, and state management
- **Key Features**:
  - PDF document loading with pdfjs-dist
  - Page-to-image conversion
  - Loading state management
  - Error handling and retry logic
- **State Management**: Manages PDF state including current page, total pages, loading states

#### `usePageFlip.ts`
- **Purpose**: Manages page-flip animations and navigation
- **Key Features**:
  - Page-flip library integration
  - Smooth page transitions
  - Responsive sizing
  - Event handling for page changes
- **Dependencies**: page-flip library

#### `useKeyboardNavigation.ts`
- **Purpose**: Handles keyboard shortcuts and navigation
- **Key Features**:
  - Arrow key navigation (←/→)
  - Home/End for first/last page

### Technology Stack

- **Framework**: Vue 3 with Composition API
- **Build Tool**: Nuxt 3
- **Styling**: Tailwind CSS v4
- **PDF Processing**: pdfjs-dist
- **Page Animation**: page-flip
- **Language**: TypeScript
- **Package Manager**: pnpm

## 🎮 Usage

### Navigation Controls

- **Mouse/Touch**: Click page corners or swipe to navigate
- **Keyboard**:
  - `←` or `→`: Navigate pages
  - `Home`: First page
  - `End`: Last page
- **Buttons**: Previous/Next buttons in the toolbar
- **Input**: Direct page number input

### Adding Your Own PDF

1. Place your PDF file in the `public/` directory
2. Update the `pdfUrl` in `app.vue`:
   ```typescript
   const pdfUrl = '/your-pdf-file.pdf';
   ```

## 🔧 Configuration

### PDF Processing Options

In `usePdfLoader.ts`, you can customize:

```typescript
const convertPdfToImages = async (pdfDocument: PDFDocumentProxy) => {
  const viewport = page.getViewport({ scale: 1.5 });
  
  const imageData = canvas.toDataURL('image/webp', 0.95);
}
```

### Page Flip Settings

In `usePageFlip.ts`, customize animation:

```typescript
const defaultOptions: PageFlipOptions = {
  width: 600,              // Page width
  height: 800,             // Page height
  flippingTime: 400,       // Animation duration (ms)
  showCover: true,         // Show cover page
  pageMode: 'double',      // Single or double page mode
  useMouseEvents: true,    // Enable mouse interactions
  swipeDistance: 30,       // Swipe sensitivity
  showPageCorners: true,   // Show page corner indicators
}
```

## ⚖️ Trade-offs

### Performance vs Quality

- **High-Quality Images**: PDF pages are rendered at 1.5x scale for crisp display
- **Memory Usage**: All pages are loaded into memory for smooth navigation
- **Initial Load Time**: Full PDF processing required before display

### User Experience vs Complexity

- **Smooth Animations**: Page-flip library provides realistic book-like experience
- **Responsive Design**: Adapts to different screen sizes automatically
- **Accessibility**: Keyboard navigation for power users


## 🚫 Known Limitations

### PDF Processing

- **Large Files**: Very large PDFs (>100MB) may cause performance issues
- **Memory**: Large PDFs consume significant memory

### Solution
- **On-Demand** Load Images in batches. Load Images on demand. Initially load 10 images.

### Feature Limitations

- **No Search**: Text search functionality not implemented
- **No Zoom**: Zoom functionality removed for simplicity

### Development Tips

```bash
# Check for TypeScript errors
pnpm typecheck

# Lint code
pnpm lint

# Format code
pnpm format

# Run tests (if available)
pnpm test
```

