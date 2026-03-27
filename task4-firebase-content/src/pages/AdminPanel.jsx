/**
 * AdminPanel.jsx — FIXED version with:
 *  1. External image URL option (no Storage upload required → fixes "Add Tile" not working)
 *  2. File upload to Firebase Storage (optional, if Storage is configured)
 *  3. Clear success/error feedback
 *  4. Admin-only access guard (redirected from ProtectedRoute)
 */
import { useState } from 'react'
import { addTile, uploadTileImage } from '../services/tileService.js'
import { useAuth } from '../context/AuthContext.jsx'

const INITIAL_FORM = {
  title: '',
  description: '',
  type: 'image',
  imageSource: 'url',    // 'url' | 'file'
  imageUrl: '',
  videoId: '',
  order: 1,
}

export default function AdminPanel() {
  const { profile } = useAuth()
  const [form, setForm] = useState(INITIAL_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    setError('')
    setSuccess('')
  }

  const handleImageFileChange = (e) => {
    setImageFile(e.target.files[0] ?? null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSuccess('')
    setError('')

    try {
      let finalImageUrl = ''

      if (form.type === 'image') {
        if (form.imageSource === 'url') {
          // ── External URL path (always works, no Storage needed) ──
          if (!form.imageUrl.trim()) throw new Error('Please enter an image URL.')
          finalImageUrl = form.imageUrl.trim()
        } else {
          // ── File upload path (requires Firebase Storage configured) ──
          if (!imageFile) throw new Error('Please select an image file.')
          finalImageUrl = await uploadTileImage(imageFile)
        }
      }

      await addTile({
        title: form.title.trim(),
        description: form.description.trim(),
        type: form.type,
        imageUrl: finalImageUrl,
        videoId: form.type === 'video' ? form.videoId.trim() : '',
        order: Number(form.order),
      })

      setSuccess('✅ Tile added successfully! Refresh the home page to see it.')
      setForm(INITIAL_FORM)
      setImageFile(null)
    } catch (err) {
      console.error('Add tile error:', err)
      setError(`❌ ${err.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin-wrapper">
      <div className="admin-card">
        {/* Header */}
        <div style={{ marginBottom: '0.25rem' }}>
          <h1 className="admin-title">Admin Panel</h1>
          <p className="admin-subtitle">
            Logged in as <strong>{profile?.displayName || profile?.email}</strong>
            {' '}· <span style={{ color: 'var(--accent)' }}>Administrator</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="admin-form">
          {/* Title */}
          <div className="field-group">
            <label className="field-label" htmlFor="title">Title *</label>
            <input id="title" name="title" type="text" required
              value={form.title} onChange={handleChange}
              className="field-input" placeholder="Content title" />
          </div>

          {/* Description */}
          <div className="field-group">
            <label className="field-label" htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={2}
              value={form.description} onChange={handleChange}
              className="field-input" style={{ resize: 'none' }} placeholder="Short description…" />
          </div>

          {/* Content type */}
          <div className="field-group">
            <label className="field-label">Content Type</label>
            <div className="type-toggle">
              {['image', 'video'].map((t) => (
                <button key={t} type="button"
                  onClick={() => setForm((p) => ({ ...p, type: t }))}
                  className={`type-btn ${form.type === t ? 'active' : ''}`}>
                  {t === 'image' ? '🖼️ Image' : '📹 YouTube Video'}
                </button>
              ))}
            </div>
          </div>

          {/* Image fields */}
          {form.type === 'image' && (
            <>
              {/* Image source toggle */}
              <div className="field-group">
                <label className="field-label">Image Source</label>
                <div className="type-toggle">
                  <button type="button"
                    onClick={() => setForm((p) => ({ ...p, imageSource: 'url' }))}
                    className={`type-btn ${form.imageSource === 'url' ? 'active' : ''}`}>
                    🔗 External URL
                  </button>
                  <button type="button"
                    onClick={() => setForm((p) => ({ ...p, imageSource: 'file' }))}
                    className={`type-btn ${form.imageSource === 'file' ? 'active' : ''}`}>
                    📁 Upload File
                  </button>
                </div>
              </div>

              {form.imageSource === 'url' ? (
                <div className="field-group">
                  <label className="field-label" htmlFor="imageUrl">Image URL *</label>
                  <input id="imageUrl" name="imageUrl" type="url"
                    value={form.imageUrl} onChange={handleChange}
                    className="field-input"
                    placeholder="https://example.com/image.jpg" />
                  <p className="field-hint">Paste any public image URL — no Firebase Storage needed.</p>
                </div>
              ) : (
                <div className="field-group">
                  <label className="field-label" htmlFor="imageFile">Upload Image *</label>
                  <input id="imageFile" type="file" accept="image/*"
                    onChange={handleImageFileChange} className="file-input" />
                  {imageFile && <p className="field-hint">Selected: {imageFile.name}</p>}
                  <p className="field-hint">Requires Firebase Storage to be enabled.</p>
                </div>
              )}
            </>
          )}

          {/* YouTube Video ID */}
          {form.type === 'video' && (
            <div className="field-group">
              <label className="field-label" htmlFor="videoId">YouTube Video ID *</label>
              <input id="videoId" name="videoId" type="text"
                value={form.videoId} onChange={handleChange}
                className="field-input" placeholder="e.g. dQw4w9WgXcQ" />
              <p className="field-hint">
                From: youtube.com/watch?v=<strong>THIS_PART</strong>
              </p>
            </div>
          )}

          {/* Display order */}
          <div className="field-group">
            <label className="field-label" htmlFor="order">Display Order</label>
            <input id="order" name="order" type="number" min={1}
              value={form.order} onChange={handleChange}
              className="field-input" style={{ maxWidth: 100 }} />
          </div>

          {/* Feedback */}
          {success && <p className="feedback success">{success}</p>}
          {error && <p className="feedback error">{error}</p>}

          <button type="submit" disabled={submitting} className="submit-btn">
            {submitting ? 'Adding tile…' : '+ Add Tile'}
          </button>
        </form>
      </div>
    </div>
  )
}
