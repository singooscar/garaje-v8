# Garaje V8

Sitio web estático de dos páginas dedicado a autos clásicos, muscle cars V8 y deportivos icónicos (Muscle V8, JDM y Clásicos Europeos).

## Estructura del proyecto

```text
.
├── index.html       # Página 1: Inicio, hero, carrusel, categorías y claves técnicas
├── catalogo.html    # Página 2: Catálogo interactivo, modal de ficha técnica y formulario
├── css/
│   └── styles.css   # Estilos propios con variables :root sobre Bootstrap
├── js/
│   └── app.js       # Interactividad en jQuery 4.1.0
└── README.md        # Documentación del proyecto
```

## Tecnologías utilizadas (por CDN)

- **HTML5** y **CSS3** (paleta oscura con variables `:root`)
- **Bootstrap 5.3.9** (CSS y Bundle JS por jsDelivr)
- **jQuery 4.1.0** (por cdnjs)
- **Git** (control de versiones local)

## Cómo abrir el proyecto

### Opción 1: Directamente en el navegador
Haz doble clic sobre `index.html` (o ábrelo con Chrome, Edge o Firefox). No requiere Node.js ni instalación de paquetes.

### Opción 2: Con un servidor local temporal (Python)
Desde la carpeta raíz del proyecto ejecuta:

```bash
python -m http.server 8000
```

Luego abre en tu navegador: `http://localhost:8000/index.html`

## Funcionalidades principales

- **Inicio (`index.html`):** barra de navegación responsiva, sección hero con paleta asfalto/rojo, carrusel de 3 vehículos destacados, grilla de categorías con animaciones hover y 3 datos técnicos clave.
- **Catálogo (`catalogo.html`):** filtro combinado por categoría (`Todos`, `Muscle V8`, `JDM`, `Europeos`) y búsqueda en tiempo real, modal de ficha técnica rellenado dinámicamente con jQuery, contador de favoritos `"Mi Garaje"` y formulario con validación en cliente.
- **Imágenes con respaldo local:** todas las fotografías cuentan con `object-fit: cover` y un respaldo SVG embebido en `onerror` en caso de bloqueos de red o ausencia de conexión externa.
