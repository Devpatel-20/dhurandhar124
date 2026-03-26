import TileGrid from '../components/TileGrid.jsx'

/**
 * Home page — renders the main content tile grid.
 */
export default function Home() {
  return (
    <main className="page-content">
      <div className="page-header">
        <h1 className="page-title">Content Hub</h1>
        <p className="page-subtitle">
          Browse, search, and interact with our curated content collection
        </p>
      </div>
      <TileGrid />
    </main>
  )
}
