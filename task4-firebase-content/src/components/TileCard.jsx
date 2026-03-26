/**
 * TileCard.jsx
 * Individual content tile with image/video thumbnail, title, like button,
 * and click-to-open-modal behaviour.
 */
import { useState } from 'react'
import { likeTile } from '../services/tileService.js'

export default function TileCard({ tile, onClick }) {
  const [likes, setLikes] = useState(tile.likes ?? 0)
  const [liked, setLiked] = useState(false)
  const [liking, setLiking] = useState(false)

  /**
   * Handle like button click.
   * Optimistically updates local count, then writes to Firestore.
   * Prevents double-liking by disabling after first click.
   */
  const handleLike = async (e) => {
    e.stopPropagation() // prevent modal open
    if (liked || liking) return
    setLiking(true)
    // Optimistic update
    setLikes((prev) => prev + 1)
    setLiked(true)
    try {
      await likeTile(tile.id)
    } catch (err) {
      // Rollback on error
      setLikes((prev) => prev - 1)
      setLiked(false)
      console.error('Like failed:', err)
    } finally {
      setLiking(false)
    }
  }

  // YouTube thumbnail if this is a video tile
  const thumbnailUrl =
    tile.type === 'video'
      ? `https://img.youtube.com/vi/${tile.videoId}/hqdefault.jpg`
      : tile.imageUrl

  return (
    <article
      className="tile-card group"
      onClick={() => onClick(tile)}
      role="button"
      tabIndex={0}
      aria-label={`Open ${tile.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick(tile)}
    >
      {/* Thumbnail */}
      <div className="tile-image-wrapper">
        <img
          src={thumbnailUrl}
          alt={tile.title}
          className="tile-image"
          loading="lazy"
        />
        {/* Video badge */}
        {tile.type === 'video' && (
          <div className="play-badge">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7L8 5z" />
            </svg>
          </div>
        )}
        {/* Hover overlay */}
        <div className="tile-overlay" />
      </div>

      {/* Content */}
      <div className="tile-body">
        <h3 className="tile-title">{tile.title}</h3>
        {tile.description && (
          <p className="tile-desc">{tile.description}</p>
        )}

        {/* Footer: likes */}
        <div className="tile-footer">
          <button
            onClick={handleLike}
            disabled={liked}
            className={`like-btn ${liked ? 'liked' : ''}`}
            aria-label={`Like ${tile.title}`}
          >
            <svg
              className="w-4 h-4"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <span>{likes}</span>
          </button>

          <span className="view-hint">
            Click to {tile.type === 'video' ? 'watch' : 'view'}
            <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  )
}
