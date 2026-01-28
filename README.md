# Graphy Dashboard

Dashboard moderno inspirado en Graphy, construido con React. Incluye una paleta de colores turquesa con fondo azul oscuro.

## Características

- **Sidebar navegable** con secciones colapsables
- **Header** con barra de búsqueda, notificaciones y menú de usuario con 3 secciones (2 botones cada una)
- **Panel de preview** tipo móvil con edición en vivo
- **Panel de configuración** con tabs y formularios
- **Paleta de colores** turquesa (#00d9c4) y azul oscuro (#0a1628)

## Estructura del Proyecto

```
graphy-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Navegación lateral
│   │   ├── Sidebar.css
│   │   ├── Header.jsx           # Barra superior con menú desplegable
│   │   ├── Header.css
│   │   ├── PreviewPanel.jsx     # Vista previa del perfil
│   │   ├── PreviewPanel.css
│   │   ├── ConfigPanel.jsx      # Panel de configuración derecho
│   │   └── ConfigPanel.css
│   ├── styles/
│   │   └── variables.css        # Variables CSS globales
│   ├── App.jsx                  # Componente principal
│   ├── App.css
│   └── index.js                 # Punto de entrada
├── package.json
└── README.md
```

## Componentes

### Sidebar (`Sidebar.jsx`)
Navegación lateral con:
- Logo de la aplicación
- Secciones: General, Graphy Mail, Graphy Pages, Graphy Cards, Graphy Commerce
- Items expandibles con chevron
- Badge de versión en el footer

### Header (`Header.jsx`)
Barra superior con:
- Botón "Mejorar con IA"
- Barra de URL con acciones (abrir, copiar, vista previa)
- Campo de búsqueda
- Notificaciones
- **Menú de usuario con 3 secciones:**
  1. **Cuenta**: Mi Perfil, Configuración
  2. **Suscripción**: Plan Actual, Facturación
  3. **Ayuda**: Soporte, Cerrar Sesión

### PreviewPanel (`PreviewPanel.jsx`)
Mockup de teléfono que muestra:
- Selector de layout
- Logo y nombre de marca
- Avatar de perfil con editor
- Username verificado
- Título/rol del usuario
- Botones de redes sociales
- Sección de biografía

### ConfigPanel (`ConfigPanel.jsx`)
Panel derecho con tabs:
- **Tab Información**: Perfil, biografía con contador de caracteres, iconos sociales, tip de Markdown
- **Tab Tema**: Selectores de color para personalización

## Variables CSS

El archivo `variables.css` define:

```css
/* Colores principales */
--bg-primary: #0a1628;      /* Fondo principal azul oscuro */
--bg-secondary: #0d1f35;    /* Fondo secundario */
--accent-primary: #00d9c4;  /* Turquesa principal */
--accent-secondary: #00b8a5; /* Turquesa secundario */

/* Textos */
--text-primary: #ffffff;
--text-secondary: #8ba3c7;
--text-muted: #5a7a9a;

/* Espaciado, bordes, sombras, transiciones... */
```

## Instalación

```bash
# Navegar al directorio
cd graphy-dashboard

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

## Dependencias

- **React 18** - Biblioteca UI
- **lucide-react** - Iconos SVG

## Uso

La aplicación se divide en tres áreas principales:

1. **Sidebar izquierdo**: Navega entre las diferentes secciones
2. **Centro**: Vista previa en tiempo real del perfil
3. **Panel derecho**: Configura información y tema

### Menú de Usuario

Click en el avatar (esquina superior derecha) para abrir el menú desplegable con:
- Cuenta (Mi Perfil, Configuración)
- Suscripción (Plan Actual, Facturación)
- Ayuda (Soporte, Cerrar Sesión)

## Personalización

### Cambiar colores

Edita `src/styles/variables.css`:

```css
:root {
  --accent-primary: #tu-color-turquesa;
  --bg-primary: #tu-azul-oscuro;
}
```

### Añadir items al menú

En `Header.jsx`, modifica el array `menuSections`:

```jsx
const menuSections = [
  {
    title: 'Nombre Sección',
    items: [
      { icon: IconComponent, label: 'Etiqueta' },
      // más items...
    ]
  }
];
```

## Licencia

MIT
