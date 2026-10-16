import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { ResponsiveImageAsset } from '../data/imageAssets'
import { ResponsiveImage } from './ResponsiveImage'

type ProjectGalleryModalProps = {
  projectTitle: string
  images: ResponsiveImageAsset[]
  activeIndex: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

const minimumZoom = 0.6
const maximumZoom = 2.4
const zoomStep = 0.2

export function ProjectGalleryModal({ projectTitle, images, activeIndex, onIndexChange, onClose }: ProjectGalleryModalProps) {
  const [zoom, setZoom] = useState(1)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const modalRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const showPrevious = () => onIndexChange((activeIndex - 1 + images.length) % images.length)
  const showNext = () => onIndexChange((activeIndex + 1) % images.length)

  useEffect(() => {
    setZoom(1)
    stageRef.current?.scrollTo({ top: 0, left: 0 })
  }, [activeIndex])

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'Tab') {
        const focusable = Array.from(modalRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleDialogKeyDown)
    return () => {
      window.removeEventListener('keydown', handleDialogKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  useEffect(() => {
    const handleGalleryKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') onIndexChange((activeIndex - 1 + images.length) % images.length)
      if (event.key === 'ArrowRight') onIndexChange((activeIndex + 1) % images.length)
      if (event.key === '+' || event.key === '=') setZoom((current) => Math.min(maximumZoom, current + zoomStep))
      if (event.key === '-') setZoom((current) => Math.max(minimumZoom, current - zoomStep))
    }

    window.addEventListener('keydown', handleGalleryKeyDown)
    return () => window.removeEventListener('keydown', handleGalleryKeyDown)
  }, [activeIndex, images.length, onIndexChange])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const handleWheel = (event: WheelEvent) => {
      event.stopPropagation()

      if (event.ctrlKey || event.metaKey) {
        event.preventDefault()
        setZoom((current) => Math.min(maximumZoom, Math.max(minimumZoom, current + (event.deltaY < 0 ? zoomStep : -zoomStep))))
        return
      }

      const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 18
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? stage.clientHeight
          : 1
      const horizontalDelta = (event.shiftKey ? event.deltaY : event.deltaX) * multiplier
      const verticalDelta = (event.shiftKey ? 0 : event.deltaY) * multiplier

      if (stage.scrollHeight > stage.clientHeight || stage.scrollWidth > stage.clientWidth) {
        event.preventDefault()
        stage.scrollBy({ top: verticalDelta, left: horizontalDelta, behavior: 'auto' })
      }
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => stage.removeEventListener('wheel', handleWheel)
  }, [])

  const gallery = (
    <div className="project-gallery-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section ref={modalRef} className="project-gallery-modal" role="dialog" aria-modal="true" aria-labelledby="project-gallery-title">
        <header className="project-gallery-header">
          <div>
            <p>PROJECT GALLERY</p>
            <h2 id="project-gallery-title">{projectTitle}</h2>
          </div>
          <button ref={closeButtonRef} type="button" className="project-gallery-close" onClick={onClose} aria-label="Close project gallery">
            <X aria-hidden="true" />
          </button>
        </header>

        <div ref={stageRef} className="project-gallery-stage" data-lenis-prevent aria-label="Scrollable full project screenshot">
          <ResponsiveImage
            key={images[activeIndex].src}
            image={images[activeIndex]}
            className="project-gallery-image"
            style={{ width: `${zoom * 100}%` }}
            alt={`Full screenshot ${activeIndex + 1} of ${projectTitle}`}
            loading="eager"
            decoding="async"
          />
        </div>

        {images.length > 1 && (
          <>
            <button type="button" className="project-gallery-arrow previous" onClick={showPrevious} aria-label="View previous screenshot">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="project-gallery-arrow next" onClick={showNext} aria-label="View next screenshot">
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}

        <footer className="project-gallery-toolbar">
          <span aria-live="polite">{activeIndex + 1} / {images.length}</span>
          <div className="project-gallery-zoom" aria-label="Image zoom controls">
            <button type="button" onClick={() => setZoom((current) => Math.max(minimumZoom, current - zoomStep))} disabled={zoom <= minimumZoom} aria-label="Zoom out">
              <ZoomOut aria-hidden="true" />
            </button>
            <output aria-live="polite">{Math.round(zoom * 100)}%</output>
            <button type="button" onClick={() => setZoom((current) => Math.min(maximumZoom, current + zoomStep))} disabled={zoom >= maximumZoom} aria-label="Zoom in">
              <ZoomIn aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setZoom(1)} disabled={zoom === 1} aria-label="Reset zoom">
              <RotateCcw aria-hidden="true" />
            </button>
          </div>
          <small>Mouse wheel to scroll · Ctrl + wheel to zoom · Esc to close</small>
        </footer>
      </section>
    </div>
  )

  return createPortal(gallery, document.body)
}
