# Estudio Aura — Peluquería

Proyecto web de una peluquería profesional llamado **Estudio Aura**. Es una página completa, con estilo propio (elegante/cálido), pensada para mostrar servicios, productos y permitir que los clientes reserven turnos.

El proyecto está desarrollado con **React + Vite** y se encuentra dentro de la carpeta `salon-app/`.

---

## ¿Qué hace la página? (funcionalidades)

### 1. Inicio (`/`)
La página principal reúne toda la identidad del estudio:
- **Hero** con mensaje principal y botones para reservar turno o ver el catálogo.
- **Sección “Nuestra esencia”**: definición de qué es una peluquería profesional y presentación del estudio.
- **Servicios principales**: accesos rápidos a Cortes de Hombre, Cortes de Mujer, Productos y Reserva de turnos.
- **Selección destacada**: muestra algunos cortes favoritos.
- **Banner de productos**: invita a conocer la tienda de cuidado capilar.
- **Valores del estudio**: técnica/arte, productos premium y atención personalizada.
- **Llamado a la acción (CTA)** para reservar turno.

### 2. Cortes de Hombres (`/hombres`)
- Catálogo de cortes masculinos (ej: Fade clásico, Texturizado Crop, Pompadour, etc.).
- Cada corte se muestra en una **tarjeta** con imagen, nombre, descripción, duración y precio.
- Sección informativa sobre la experiencia/asesoramiento.

### 3. Cortes de Mujeres (`/mujeres`)
- Catálogo de cortes femeninos (ej: Bob recto, Largo en capas, Pixie, Shag, etc.).
- Tarjetas con imagen, descripción, duración y precio.
- Sección informativa sobre el cuidado y diagnóstico capilar.

### 4. Catálogo (`/catalogo`)
- Muestra **todos los cortes** (hombres y mujeres) en un solo lugar.
- **Filtro por categoría**: Todos / Hombres / Mujeres.
- **Buscador** por nombre o descripción del corte.
- Contador de resultados.

### 5. Productos / Accesorios y cuidado (`/productos`)
- Tienda de productos capilares: shampoos, acondicionadores, máscaras, óleos, cremas de peinar, sprays, etc.
- Tarjetas con imagen, categoría, descripción y precio.
- Botón **“Agregar al carrito”** (funcional).
- Bloque informativo (calidad profesional, asesoramiento, retiro en el estudio).

### 6. Turnos (`/turnos`)
Turnero online para que los clientes reserven:
- Selección de **día** (atención de lunes a sábado; domingos cerrado).
- Selección de **horario** disponible (grilla de horarios).
- Los horarios ya reservados aparecen como **ocupados** (no se pueden elegir).
- Formulario con nombre, teléfono, servicio elegido y nota opcional.
- Confirmación del turno en pantalla.
- Las reservas se guardan en `localStorage` (simulación de turnos tomados por clientes).
- Panel lateral con los turnos reservados del día seleccionado.

### 7. Carrito (`/carrito`)
- Lista de productos agregados.
- Permite **aumentar/disminuir cantidad**, **quitar** productos y **vaciar** el carrito.
- Muestra subtotal por producto y total general.
- El carrito se guarda en `localStorage` (se mantiene al recargar).
- Botón para **consultar por WhatsApp** con el detalle del pedido.
- Aclara que el pago/retiro se coordina en el estudio.

### 8. Navegación y diseño general
- **Navbar** fijo con links a todas las secciones y acceso al carrito (con contador de items).
- **Footer** con marca, links, datos de contacto/horario y redes.
- Todas las páginas se pueden recorrer entre sí (navegación con React Router).
- Diseño **responsive** (adaptado a celular, tablet y escritorio).
- Estilo visual propio: paleta cálida, tipografías elegantes, íconos SVG personalizados, tarjetas con imágenes de proporción uniforme.

---

## Tecnologías usadas

- **React** (componentes y UI)
- **Vite** (entorno de desarrollo/build)
- **React Router DOM** (navegación entre páginas)
- **CSS** propio (diseño y responsive, sin framework externo)
- **LocalStorage** (persistencia del carrito y de los turnos)
- **Google Fonts** (Playfair Display + DM Sans)

---

## Cómo ejecutar el proyecto

### Requisitos
- **Node.js** instalado (recomendado v18+; el proyecto se probó con Node v24).
- **npm** (viene con Node).

### Pasos
1. Abrir una terminal en la carpeta del proyecto:
   ```bash
   cd salon-app
   ```
2. Instalar dependencias (si todavía no están instaladas):
   ```bash
   npm install
   ```
3. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la URL que muestre la terminal (normalmente):
   - `http://localhost:5173`

### Otros comandos útiles
```bash
npm run build    # Genera la versión de producción
npm run preview  # Previsualiza el build
```

---

## Estructura del proyecto

```text
TrabajoPeluqueria/
├── README.md
└── salon-app/
    ├── index.html
    ├── package.json
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── main.jsx              # Punto de entrada
        ├── App.jsx               # Rutas y layout principal
        ├── index.css             # Estilos globales
        ├── components/
        │   ├── Navbar.jsx        # Barra de navegación
        │   ├── Footer.jsx        # Pie de página
        │   ├── Icons.jsx         # Íconos SVG propios
        │   └── ServiceCard.jsx   # Tarjeta reutilizable de cortes
        ├── context/
        │   └── CartContext.jsx   # Estado global del carrito (localStorage)
        ├── data/
        │   ├── catalog.js        # Datos de cortes, productos y horarios
        │   └── format.js         # Formateo de precios (ARS)
        └── pages/
            ├── Home.jsx          # Inicio
            ├── Men.jsx           # Cortes de hombres
            ├── Women.jsx         # Cortes de mujeres
            ├── Catalog.jsx       # Catálogo con filtro/buscador
            ├── Products.jsx      # Productos
            ├── Booking.jsx       # Turnero
            ├── Cart.jsx          # Carrito
            ├── Gallery.jsx       # (PENDIENTE - para compañero)
            ├── Team.jsx          # (PENDIENTE - para compañero)
            └── Contact.jsx       # (PENDIENTE - para compañero)
```

---

## ¿Qué tiene que hacer mi compañero? (pendientes)

Hay **3 páginas ya creadas y conectadas** en el proyecto, pero están en blanco/placeholder para que las complete el compañero:

### 1. Galería (`/galeria`) — `src/pages/Gallery.jsx`
**Objetivo:** mostrar trabajos reales del salón.
- Agregar una grilla de fotos de cortes/trabajos (antes y después si se quiere).
- Puede incluir filtros (hombre/mujer/color/corte).
- Mantener el mismo estilo de tarjetas e imágenes (proporciones parejas).
- Reutilizar el `page-hero` y las clases existentes para que se vea consistente.

### 2. Equipo (`/equipo`) — `src/pages/Team.jsx`
**Objetivo:** presentar a los profesionales del estudio.
- Crear tarjetas de cada estilista/barbero (foto, nombre, especialidad, experiencia).
- Opcional: redes sociales o botón para reservar con esa persona.
- Mantener el diseño coherente con el resto de la web.

### 3. Contacto (`/contacto`) — `src/pages/Contact.jsx`
**Objetivo:** facilitar la comunicación con el salón.
- Agregar formulario de contacto (nombre, email/teléfono, mensaje).
- Mostrar datos del estudio: dirección, teléfono, horarios, WhatsApp.
- Opcional: mapa embebido (Google Maps) y links a redes.
- Validar campos básicos del formulario.

### Importante (para que no se rompa nada)
- **No cambiar las rutas** ya definidas en `src/App.jsx` (`/galeria`, `/equipo`, `/contacto`).
- **No borrar** las páginas existentes ni el contexto del carrito (`CartContext`).
- Usar los componentes/estilos que ya existen (`container`, `section`, `page-hero`, `btn`, `card`, etc.) para mantener el mismo diseño.
- Si agrega imágenes, tratar de que tengan proporciones similares (para que las tarjetas no queden desparejas).
- Si agrega nuevos links en el menú, hacerlo en `src/components/Navbar.jsx` y/o `src/components/Footer.jsx`.
- Probar en celular (responsive) antes de subir cambios.
- Correr `npm run build` antes de commitear para verificar que no haya errores.

### Cómo trabajar y subir cambios
```bash
cd salon-app
npm install
npm run dev
# hacer cambios...
npm run build
```
Luego commitear y pushear al repo desde la raíz del proyecto.

---

## Ideas extra (para seguir mejorando)

- **Panel de administración**: para cargar/editar cortes y productos sin tocar código.
- **Backend real** para turnos (hoy se guardan en localStorage del navegador).
- **Login de clientes** para ver historial de turnos.
- **Confirmación de turno por WhatsApp/email**.
- **Selección de profesional** al reservar (cuando esté la página de Equipo).
- **Servicios extra**: coloración, barbería, tratamientos, alisados, etc.
- **Galería antes/después** con slider comparador.
- **Reseñas/testimonios** de clientes.
- **Promociones/combos** (ej: corte + barba, corte + tratamiento).
- **Buscador/filtro también en productos** (por categoría o precio).
- **Página de detalle** por corte/producto.
- **Modo oscuro** (opcional).
- **Accesibilidad**: mejorar etiquetas ARIA y contraste donde haga falta.
- **SEO básico**: meta tags por página.
- **Pasarela de pago** (si en el futuro quieren vender online).

---

## Notas

- Las imágenes actuales se cargan desde Unsplash (URLs externas) para mostrar el diseño. Se pueden reemplazar por fotos propias del salón.
- Los precios están en ARS (pesos argentinos) y son de ejemplo.
- El turnero y el carrito funcionan como demo en el navegador (sin servidor). Para producción real, conviene conectar un backend/base de datos.
