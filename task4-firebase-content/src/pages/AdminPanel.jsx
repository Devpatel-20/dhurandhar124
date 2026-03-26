/**
 * AdminPanel.jsx (page)
 * Simple form to add new tiles directly to Firestore.
 * Supports image upload to Firebase Storage + YouTube video tiles.
 */
import { useState } from 'react'
import { addTile, uploadTileImage } from '../services/tileService.js'

const INITIAL_FORM = {
  title: '',
  description: '',
  type: 'image',
  videoId: '',
  order: 1,
}

export default function AdminPanel() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0] ?? null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSuccess('')
    setError('')

    try {
      let imageUrl = ''

      // If type is image, upload file to Storage first
      if (form.type === 'image') {
        if (!imageFile) throw new Error('Please select an image file.')
        imageUrl = await uploadTileImage(imageFile)
      }

      await addTile({
        title: form.title.trim(),
        description: form.description.trim(),
        type: form.type,
        imageUrl,
        videoId: form.type === 'video' ? form.videoId.trim() : '',
        order: Number(form.order),
      })

      setSuccess('✅ Tile added successfully!')
      setForm(INITIAL_FORM)
      setImageFile(null)
    } catch (err) {
      setError(`❌ ${err.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin-wrapper">
      <div className="admin-card">
        <h1 className="admin-title">Admin Panel</h1>
        <p className="admin-subtitle">Add new content tiles to Firebase</p>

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
            <textarea id="description" name="description" rows={3}
              value={form.description} onChange={handleChange}
              className="field-input resize-none" placeholder="Short description…" />
          </div>

          {/* Type */}
          <div className="field-group">
            <label className="field-label">Content Type</label>
            <div className="type-toggle">
              {['image', 'video'].map((t) => (
                <button key={t} type="button"
                  onClick={() => setForm((p) => ({ ...p, type: t }))}
                  className={`type-btn ${form.type === t ? 'active' : ''}`}
                >
                  {t === 'image' ? '🖼️ Image' : '📹 YouTube Video'}
                </button>
              ))}
            </div>
          </div>

          {/* Conditionally show image upload or video ID */}
          {form.type === 'image' ? (
            <div className="field-group">
              <label className="field-label" htmlFor="imageFile">Image File *</label>
              <input id="imageFile" type="file" accept="image/*"
                onChange={handleImageChange} className="file-input" />
              {imageFile && (
                <p className="field-hint">Selected: {imageFile.name}</p>
              )}
            </div>
          ) : (
            <div className="field-group">
              <label className="field-label" htmlFor="videoId">YouTube Video ID *</label>
              <input id="videoId" name="videoId" type="text"
                value={form.videoId} onChange={handleChange}
                className="field-input" placeholder="e.g. dQw4w9WgXcQ" />
              <p className="field-hint">
                The ID from youtube.com/watch?v=<strong>THIS_PART</strong>
              </p>
            </div>
          )}

          {/* Order */}
          <div className="field-group">
            <label className="field-label" htmlFor="order">Display Order</label>
            <input id="order" name="order" type="number" min={1}
              value={form.order} onChange={handleChange}
              className="field-input w-28" />
          </div>

          {/* Feedback */}
          {success && <p className="feedback success">{success}</p>}
          {error && <p className="feedback error">{error}</p>}

          <button type="submit" disabled={submitting} className="submit-btn">
            {submitting ? 'Uploading…' : 'Add Tile'}
          </button>
        </form>
      </div>
    </div>
  )
}
