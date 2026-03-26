/**
 * TileGrid.jsx
 * Fetches tiles from Firestore on mount, handles loading/error states,
 * filters by search query, and renders responsive grid of TileCards.
 */
import { useState, useEffect, useMemo } from 'react'
import { fetchTiles } from '../services/tileService.js'
import TileCard from './TileCard.jsx'
import SkeletonCard from './SkeletonCard.jsx'
import Modal from './Modal.jsx'
import SearchBar from './SearchBar.jsx'

// Number of skeleton cards to show while loading
const SKELETON_COUNT = 6

export default function TileGrid() {
  const [tiles, setTiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [selectedTile, setSelectedTile] = useState(null)

  // Fetch tiles once on mount
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchTiles()
      .then((data) => { if (!cancelled) { setTiles(data); setLoading(false) } })
      .catch((err) => { if (!cancelled) { setError(err.message); setLoading(false) } })
    return () => { cancelled = true }
  }, [])

  // Filter tiles by search query (case-insensitive title match)
  const filteredTiles = useMemo(
    () =>
      tiles.filter((t) =>
        t.title?.toLowerCase().includes(search.toLowerCase()),
      ),
    [tiles, search],
  )

  return (
    <section className="grid-section">
      {/* Search bar */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Results count */}
      {!loading && !error && (
        <p className="results-count">
          {search
            ? `${filteredTiles.length} of ${tiles.length} results`
            : `${tiles.length} items`}
        </p>
      )}

      {/* Error state */}
      {error && (
        <div className="error-banner" role="alert">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Failed to load tiles: {error}</span>
          <button
            onClick={() => window.location.reload()}
            className="error-retry"
          >
            Retry
          </button>
        </div>
      )}

      {/* Tile grid */}
      <div className="tile-grid">
        {loading
          ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <SkeletonCard key={i} />
            ))
          : filteredTiles.length > 0
          ? filteredTiles.map((tile) => (
              <TileCard key={tile.id} tile={tile} onClick={setSelectedTile} />
            ))
          : (
            <div className="empty-state">
              <p>No content found{search ? ` for "${search}"` : ''}.</p>
            </div>
          )}
      </div>

      {/* Modal */}
      {selectedTile && (
        <Modal tile={selectedTile} onClose={() => setSelectedTile(null)} />
      )}
    </section>
  )
}
