import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { GalleryImage } from '../../data/projects';
import { ImageSlot } from '../../components/ImageSlot';

interface ImageViewerProps {
  images: GalleryImage[];
  selectedIndex: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function ImageViewer({ images, selectedIndex, onClose, onIndexChange }: ImageViewerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const image = selectedIndex === null ? undefined : images[selectedIndex];
  const isOpen = selectedIndex !== null;
  const closeViewer = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onIndexChange(Math.max(0, selectedIndex - 1));
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onIndexChange(Math.min(images.length - 1, selectedIndex + 1));
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeViewer();
      } else if (event.key === 'Tab') {
        const controls = viewerRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled)');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeViewer, images.length, isOpen, onIndexChange, selectedIndex]);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);


  const showPrevious = () => selectedIndex !== null && onIndexChange(Math.max(0, selectedIndex - 1));
  const showNext = () => selectedIndex !== null && onIndexChange(Math.min(images.length - 1, selectedIndex + 1));

  return (
    <AnimatePresence>
      {image && selectedIndex !== null && (
        <motion.div
          ref={viewerRef}
          className="image-viewer viewer-expand"
          role="dialog"
          aria-modal="true"
          aria-label={`${image.title} image viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.24 }}
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (!target.closest('button, .viewer-image-frame img, .viewer-image-frame .image-placeholder')) closeViewer();
          }}
          onTouchStart={(event) => { (event.currentTarget as HTMLElement).dataset.touchX = String(event.touches[0]?.clientX ?? 0); }}
          onTouchEnd={(event) => {
            const start = Number((event.currentTarget as HTMLElement).dataset.touchX ?? 0);
            const delta = (event.changedTouches[0]?.clientX ?? start) - start;
            if (Math.abs(delta) > 60) delta < 0 ? showNext() : showPrevious();
          }}
        >
          <div className="viewer-toolbar">
            <div className="viewer-context"><span className="eyebrow">{image.title}</span><span>{String(selectedIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span></div>
            <div className="viewer-actions">
              <button ref={closeButtonRef} type="button" className="viewer-close" onClick={closeViewer} aria-label="Close image viewer">Close <span aria-hidden="true">×</span></button>
            </div>
          </div>

          <div className="viewer-main">
            <button type="button" className="viewer-arrow" onClick={showPrevious} disabled={selectedIndex === 0} aria-label="Previous image">←</button>
            <motion.div className="viewer-image-frame" layout transition={{ duration: reducedMotion ? 0 : 0.25 }}>
              <ImageSlot image={image} title={`${image.title} screen`} index={selectedIndex} className="viewer-image" loading="eager" />
            </motion.div>
            <button type="button" className="viewer-arrow" onClick={showNext} disabled={selectedIndex === images.length - 1} aria-label="Next image">→</button>
          </div>

          <div className="viewer-caption">
            <span className="viewer-key-hint">Use arrow keys to browse <i>·</i> Escape to close</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
