import React, { useState } from 'react';
import {
  Home,
  Mail,
  Link2,
  BarChart3,
  FileText,
  Scissors,
  CreditCard,
  ShoppingCart,
  Users,
  ChevronDown,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import './Sidebar.css';

const menuItems = [
  {
    section: 'GENERAL',
    items: [
      { icon: Home, label: 'Inicio', path: '/' }
    ]
  },
  {
    section: 'GRAPHY MAIL',
    items: [
      { icon: Mail, label: 'Correo', path: '/correo', hasSubmenu: true }
    ]
  },
  {
    section: 'GRAPHY PAGES',
    items: [
      { icon: Link2, label: 'Árbol de Enlaces', path: '/enlaces', hasSubmenu: true, active: true },
      { icon: BarChart3, label: 'Estadísticas', path: '/estadisticas' },
      { icon: FileText, label: 'Mi página', path: '/mi-pagina', highlight: true }
    ]
  },
  {
    section: 'GRAPHY CARDS',
    items: [
      { icon: Scissors, label: 'Acortador', path: '/acortador', hasSubmenu: true },
      { icon: CreditCard, label: 'NFC Cards', path: '/nfc-cards', hasSubmenu: true }
    ]
  },
  {
    section: 'GRAPHY COMMERCE',
    items: [
      { icon: ShoppingCart, label: 'E-commerce', path: '/ecommerce', hasSubmenu: true },
      { icon: Users, label: 'Clientes', path: '/clientes', hasSubmenu: true }
    ]
  }
];

function Sidebar() {
  const [expandedItems, setExpandedItems] = useState(['Árbol de Enlaces']);

  const toggleExpand = (label) => {
    setExpandedItems(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Sparkles size={24} />
        </div>
        <span className="logo-text">graphy</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((section, sectionIndex) => (
          <div key={sectionIndex} className="nav-section">
            <span className="section-title">{section.section}</span>
            <ul className="nav-list">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                const isExpanded = expandedItems.includes(item.label);

                return (
                  <li key={itemIndex}>
                    <button
                      className={`nav-item ${item.active ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`}
                      onClick={() => item.hasSubmenu && toggleExpand(item.label)}
                    >
                      <Icon size={18} className="nav-icon" />
                      <span className="nav-label">{item.label}</span>
                      {item.hasSubmenu && (
                        <span className="nav-chevron">
                          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="version-badge">
          <Sparkles size={16} />
          <span>Versión 1.5</span>
        </div>
        <p className="version-text">
          ¡Nuevo! Gestiona tus workspaces y organiza tu catálogo de productos y servicios desde un solo lugar.
        </p>
        <button className="catalog-btn">
          Ver Catálogo →
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
