/**
 * SkeletonCard.jsx
 * Loading skeleton that mirrors the TileCard layout.
 * Displayed while tile data is being fetched from Firestore.
 */
export default function SkeletonCard() {
  return (
    <div className="tile-card skeleton-card" aria-hidden="true">
      <div className="tile-image-wrapper bg-skeleton" />
      <div className="tile-body space-y-3">
        <div className="h-4 bg-skeleton rounded-lg w-3/4" />
        <div className="h-3 bg-skeleton rounded-lg w-full" />
        <div className="h-3 bg-skeleton rounded-lg w-2/3" />
        <div className="h-8 bg-skeleton rounded-lg w-1/3 mt-2" />
      </div>
    </div>
  )
}
