/**
 * Modal.jsx
 * Full-screen modal that displays tile detail.
 * For video tiles (type === "video"), embeds a YouTube iframe.
 * For image tiles, shows the full image with description.
 */
import { useEffect } from 'react'

export default function Modal({ tile, onClose }) {
  if (!tile) return null

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={tile.title}
    >
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Media */}
        <div className="modal-media">
          {tile.type === 'video' ? (
            /* YouTube embedded player — no redirect */
            <iframe
              src={`https://www.youtube.com/embed/${tile.videoId}?autoplay=1&rel=0`}
              title={tile.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full aspect-video rounded-xl"
            />
          ) : (
            <img
              src={tile.imageUrl}
              alt={tile.title}
              className="w-full rounded-xl object-cover max-h-96"
            />
          )}
        </div>

        {/* Info */}
        <div className="modal-info">
          <h2 className="modal-title">{tile.title}</h2>
          {tile.description && (
            <p className="modal-desc">{tile.description}</p>
          )}
          <div className="modal-meta">
            <span className="meta-badge">
              {tile.type === 'video' ? '📹 Video' : '🖼️ Image'}
            </span>
            <span className="meta-badge">❤️ {tile.likes ?? 0} likes</span>
          </div>
        </div>
      </div>
    </div>
  )
}
