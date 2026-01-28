import React, { useState } from 'react';
import {
  ExternalLink,
  Instagram,
  Plus,
  Trash2,
  GripVertical,
  Link2,
  ChevronDown,
  Info
} from 'lucide-react';
import './ConfigPanel.css';

function ConfigPanel() {
  const [activeTab, setActiveTab] = useState('info');

  return (
    <div className="config-panel">
      <div className="config-tabs">
        <button
          className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Información
        </button>
        <button
          className={`tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
          onClick={() => setActiveTab('theme')}
        >
          Tema
        </button>
      </div>

      <div className="config-content">
        {activeTab === 'info' && (
          <>
            {/* Profile Section */}
            <div className="profile-card">
              <div className="profile-header">
                <div className="profile-avatar-small">
                  <span>👤</span>
                </div>
                <div className="profile-info">
                  <div className="profile-name">
                    <span>@josetb</span>
                    <ExternalLink size={14} className="external-icon" />
                  </div>
                  <p className="profile-role">
                    Gerente Ejecutivo | Graphosfera | Relaciones
                  </p>
                </div>
              </div>

              <div className="bio-input-container">
                <textarea
                  className="bio-textarea"
                  placeholder="Escribe tu biografía..."
                  defaultValue="**Graphosfera** ofrece soluciones **Graphy** para impulsar tu presencia digital. Especialistas"
                />
                <span className="char-count">153/45 caracteres</span>
              </div>

              <div className="social-icons-row">
                <button className="social-icon-btn active">
                  <Instagram size={18} />
                </button>
              </div>

              <div className="markdown-tip">
                <Info size={14} />
                <span>
                  La biografía y los <strong>módulos de texto</strong> soportan Markdown.
                </span>
                <a href="#" className="tip-link">Ver ejemplos</a>
              </div>
            </div>

            {/* Content Section */}
            <div className="content-section">
              <button className="section-header">
                <span>Agregar Contenido</span>
                <ChevronDown size={18} />
              </button>

              <div className="links-section">
                <span className="section-label">Enlaces</span>
                <button className="add-link-btn">
                  <Plus size={18} />
                  <span>Agregar</span>
                </button>
              </div>

              {/* Link Card */}
              <div className="link-card">
                <div className="link-drag">
                  <GripVertical size={16} />
                </div>
                <div className="link-icon">
                  <Link2 size={18} />
                </div>
                <div className="link-content">
                  <span className="link-title">¡Crea tu sitio GRATIS aquí!</span>
                  <span className="link-url">graphy.is</span>
                </div>
                <button className="link-delete">
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Link Settings */}
              <div className="link-settings">
                <div className="setting-row">
                  <label className="setting-label">Tipo de visualización</label>
                  <div className="select-wrapper">
                    <select className="setting-select">
                      <option>Tarjeta ancho completo</option>
                      <option>Tarjeta compacta</option>
                      <option>Solo texto</option>
                    </select>
                    <ChevronDown size={14} className="select-arrow" />
                  </div>
                </div>

                <div className="setting-row">
                  <label className="setting-label">Posición del texto</label>
                  <div className="select-wrapper">
                    <select className="setting-select">
                      <option>Abajo</option>
                      <option>Arriba</option>
                      <option>Centro</option>
                    </select>
                    <ChevronDown size={14} className="select-arrow" />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'theme' && (
          <div className="theme-section">
            <h3 className="theme-title">Personalización del tema</h3>
            <p className="theme-description">
              Configura los colores y estilos de tu página.
            </p>

            <div className="color-picker-group">
              <label className="color-label">Color primario</label>
              <div className="color-options">
                <button className="color-swatch active" style={{ background: '#00d9c4' }}></button>
                <button className="color-swatch" style={{ background: '#6366f1' }}></button>
                <button className="color-swatch" style={{ background: '#ec4899' }}></button>
                <button className="color-swatch" style={{ background: '#f59e0b' }}></button>
              </div>
            </div>

            <div className="color-picker-group">
              <label className="color-label">Color de fondo</label>
              <div className="color-options">
                <button className="color-swatch active" style={{ background: '#0a1628' }}></button>
                <button className="color-swatch" style={{ background: '#1a1a2e' }}></button>
                <button className="color-swatch" style={{ background: '#0f0f0f' }}></button>
                <button className="color-swatch" style={{ background: '#1e293b' }}></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ConfigPanel;
