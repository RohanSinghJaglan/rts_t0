import { useState } from 'react';
import './OverlayManager.css';

function OverlayManager({ overlays, onOverlaysChange }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    type: 'text',
    content: '',
    position: { x: 10, y: 10 },
    size: { width: 200, height: 50 },
    style: { fontSize: '16px', color: '#ffffff' },
  });

  const resetForm = () => {
    setFormData({
      type: 'text',
      content: '',
      position: { x: 10, y: 10 },
      size: { width: 200, height: 50 },
      style: { fontSize: '16px', color: '#ffffff' },
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/api/overlays/${editingId}`
      : 'http://localhost:5000/api/overlays';

    const method = editingId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        onOverlaysChange();
        resetForm();
      }
    } catch (error) {
      console.error('Error saving overlay:', error);
    }
  };

  const handleEdit = (overlay) => {
    setFormData({
      type: overlay.type,
      content: overlay.content,
      position: overlay.position,
      size: overlay.size,
      style: overlay.style || { fontSize: '16px', color: '#ffffff' },
    });
    setEditingId(overlay._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this overlay?')) return;

    try {
      await fetch(`http://localhost:5000/api/overlays/${id}`, {
        method: 'DELETE',
      });
      onOverlaysChange();
    } catch (error) {
      console.error('Error deleting overlay:', error);
    }
  };

  return (
    <div className="overlay-manager">
      <div className="manager-header">
        <h2>🎨 Overlay Manager</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-add"
        >
          {showForm ? '✕ Cancel' : '+ Add Overlay'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="overlay-form">
          <div className="form-group">
            <label>Type</label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className="form-control"
            >
              <option value="text">Text</option>
              <option value="logo">Logo (URL)</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              {formData.type === 'text' ? 'Text Content' : 'Image URL'}
            </label>
            <input
              type="text"
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              className="form-control"
              required
              placeholder={
                formData.type === 'text'
                  ? 'Enter text...'
                  : 'https://example.com/logo.png'
              }
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>X Position (%)</label>
              <input
                type="number"
                value={formData.position.x}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    position: { ...formData.position, x: e.target.value },
                  })
                }
                className="form-control"
                min="0"
                max="100"
              />
            </div>
            <div className="form-group">
              <label>Y Position (%)</label>
              <input
                type="number"
                value={formData.position.y}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    position: { ...formData.position, y: e.target.value },
                  })
                }
                className="form-control"
                min="0"
                max="100"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Width (px)</label>
              <input
                type="number"
                value={formData.size.width}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    size: { ...formData.size, width: e.target.value },
                  })
                }
                className="form-control"
                min="10"
                max="500"
              />
            </div>
            <div className="form-group">
              <label>Height (px)</label>
              <input
                type="number"
                value={formData.size.height}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    size: { ...formData.size, height: e.target.value },
                  })
                }
                className="form-control"
                min="10"
                max="500"
              />
            </div>
          </div>

          {formData.type === 'text' && (
            <div className="form-row">
              <div className="form-group">
                <label>Font Size</label>
                <input
                  type="text"
                  value={formData.style.fontSize}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      style: { ...formData.style, fontSize: e.target.value },
                    })
                  }
                  className="form-control"
                  placeholder="16px"
                />
              </div>
              <div className="form-group">
                <label>Text Color</label>
                <input
                  type="color"
                  value={formData.style.color}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      style: { ...formData.style, color: e.target.value },
                    })
                  }
                  className="form-control"
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn-submit">
            {editingId ? '💾 Update Overlay' : '✨ Create Overlay'}
          </button>
        </form>
      )}

      <div className="overlays-list">
        <h3>Saved Overlays ({overlays.length})</h3>
        {overlays.length === 0 ? (
          <p className="empty-state">No overlays yet. Create one above!</p>
        ) : (
          overlays.map((overlay) => (
            <div key={overlay._id} className="overlay-item">
              <div className="overlay-info">
                <span className="overlay-type-badge">{overlay.type}</span>
                <span className="overlay-content">
                  {overlay.content.substring(0, 30)}
                  {overlay.content.length > 30 ? '...' : ''}
                </span>
              </div>
              <div className="overlay-actions">
                <button
                  onClick={() => handleEdit(overlay)}
                  className="btn-icon btn-edit"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(overlay._id)}
                  className="btn-icon btn-delete"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default OverlayManager;
