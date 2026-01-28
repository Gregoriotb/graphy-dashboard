import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Sparkles,
  ExternalLink,
  Copy,
  Eye,
  Bell,
  User,
  Settings,
  LogOut,
  HelpCircle,
  CreditCard,
  Shield
} from 'lucide-react';
import './Header.css';

const menuSections = [
  {
    title: 'Cuenta',
    items: [
      { icon: User, label: 'Mi Perfil' },
      { icon: Settings, label: 'Configuración' }
    ]
  },
  {
    title: 'Suscripción',
    items: [
      { icon: CreditCard, label: 'Plan Actual' },
      { icon: Shield, label: 'Facturación' }
    ]
  },
  {
    title: 'Ayuda',
    items: [
      { icon: HelpCircle, label: 'Soporte' },
      { icon: LogOut, label: 'Cerrar Sesión' }
    ]
  }
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <button className="ai-btn">
          <Sparkles size={16} />
          <span>Mejorar con IA</span>
        </button>
      </div>

      <div className="header-center">
        <div className="url-bar">
          <span className="url-icon">🌐</span>
          <span className="url-text">gfl.ink/josetb</span>
          <div className="url-actions">
            <button className="url-action" title="Abrir enlace">
              <ExternalLink size={16} />
            </button>
            <button className="url-action" title="Copiar">
              <Copy size={16} />
            </button>
            <button className="url-action" title="Vista previa">
              <Eye size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="header-right">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar (/) recursos, documentos, productos y más"
            className="search-input"
          />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        <div className="user-menu" ref={menuRef}>
          <button
            className="user-avatar"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="avatar-initials">JB</span>
          </button>

          {isMenuOpen && (
            <div className="dropdown-menu">
              {menuSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="menu-section">
                  <span className="menu-section-title">{section.title}</span>
                  {section.items.map((item, itemIndex) => {
                    const Icon = item.icon;
                    return (
                      <button key={itemIndex} className="menu-item">
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
