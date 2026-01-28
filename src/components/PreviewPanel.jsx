import React from 'react';
import { Instagram, Plus, Maximize2, CheckCircle, Edit3 } from 'lucide-react';
import './PreviewPanel.css';

function PreviewPanel() {
  return (
    <div className="preview-panel">
      <div className="preview-container">
        <div className="phone-mockup">
          <div className="phone-header">
            <div className="layout-selector">
              <span>Layout: Moderno</span>
              <span className="dropdown-arrow">▼</span>
            </div>
            <button className="fullscreen-btn">
              <Maximize2 size={16} />
            </button>
          </div>

          <div className="phone-content">
            <div className="brand-logo-container">
              <div className="brand-logo">
                <div className="logo-design">
                  <span className="logo-letter">G</span>
                </div>
              </div>
              <h1 className="brand-name">graphosfera</h1>
            </div>

            <div className="profile-section">
              <div className="position-selector">
                <span>Posición: Centro</span>
                <span className="dropdown-arrow">▼</span>
              </div>
              <div className="profile-avatar">
                <div className="avatar-placeholder">
                  <span>👤</span>
                </div>
                <button className="edit-avatar-btn">
                  <Edit3 size={12} />
                </button>
              </div>
            </div>

            <div className="user-info">
              <div className="username">
                <span>@josetb</span>
                <CheckCircle size={16} className="verified-badge" />
                <button className="edit-btn">
                  <Edit3 size={12} />
                </button>
              </div>
              <p className="user-title">
                Gerente Ejecutivo | Graphosfera | Relaciones Públicas y Publicidad
                <button className="edit-btn">
                  <Edit3 size={12} />
                </button>
              </p>
            </div>

            <div className="social-buttons">
              <button className="social-btn instagram">
                <Instagram size={20} />
              </button>
              <button className="social-btn add-social">
                <Plus size={20} />
              </button>
            </div>

            <div className="bio-section">
              <p className="bio-text">
                <strong>Graphosfera</strong> ofrece soluciones <strong>Graphy</strong> para impulsar tu presencia digital. Especialistas en estrategias, diseño y contenido para marcas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreviewPanel;
