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

# Estudio Aura — Hoja de ruta de desarrollo

## Objetivo del proyecto

Convertir Estudio Aura en una plataforma integral de gestión para peluquerías y salones de belleza.

El sistema tendrá dos interfaces principales:

- **Sitio público:** destinado a clientes que quieran consultar servicios, productos, conocer el establecimiento y reservar turnos.
- **Panel administrativo:** destinado al propietario y empleados para gestionar turnos, clientes, servicios, productos, inventario, ventas y estadísticas.

El objetivo a largo plazo es desarrollar una plataforma reutilizable y configurable para diferentes peluquerías y establecimientos de belleza.

---

## Estado actual

El proyecto se encuentra en fase beta.

### Tecnologías actuales

- React 19.
- Vite.
- JavaScript.
- React Router DOM.
- CSS personalizado.
- LocalStorage.

### Funcionalidades existentes

- Página principal.
- Catálogo de cortes masculinos.
- Catálogo de cortes femeninos.
- Buscador y filtros.
- Catálogo de productos.
- Carrito de compras.
- Turnero básico.
- Persistencia local de turnos y carrito.
- Galería de referencias.
- Página de equipo en estado placeholder.
- Página de contacto con integración mediante enlace de WhatsApp.
- Diseño responsive.

### Limitaciones actuales

- No existe backend.
- No existe base de datos.
- Los datos comerciales se almacenan localmente.
- No existe autenticación.
- No existe panel administrativo.
- Los servicios y productos están definidos estáticamente.
- No existe sincronización entre dispositivos.
- El turnero no garantiza disponibilidad global.
- Los datos de contacto y precios son de demostración.
- No existe un sistema real de ventas ni control de inventario.

---

# ROADMAP

## FASE 1 — Backend y base de datos

- [ ] Crear proyecto ASP.NET Core Web API.
- [ ] Configurar SQL Server.
- [ ] Configurar Entity Framework Core.
- [ ] Crear modelos y entidades.
- [ ] Diseñar relaciones entre tablas.
- [ ] Crear migraciones.
- [ ] Configurar conexión con React.
- [ ] Implementar API REST.
- [ ] Implementar validaciones del servidor.
- [ ] Implementar manejo centralizado de errores.
- [ ] Configurar Swagger.
- [ ] Separar entornos de desarrollo y producción.
- [ ] Implementar transacciones y control de concurrencia.

## FASE 2 — Autenticación y seguridad

- [ ] Implementar inicio de sesión.
- [ ] Implementar registro controlado.
- [ ] Implementar recuperación de contraseña.
- [ ] Implementar JWT.
- [ ] Crear roles de usuario.
- [ ] Crear permisos por módulo.
- [ ] Proteger rutas del frontend.
- [ ] Proteger endpoints del backend.
- [ ] Implementar cierre de sesión.
- [ ] Configurar almacenamiento seguro de contraseñas.
- [ ] Implementar auditoría de operaciones.
- [ ] Configurar protección contra ataques comunes.

## FASE 3 — Panel administrativo

- [ ] Crear layout administrativo.
- [ ] Crear dashboard.
- [ ] Crear menú lateral.
- [ ] Crear panel de usuarios.
- [ ] Crear panel de clientes.
- [ ] Crear panel de empleados.
- [ ] Crear panel de servicios.
- [ ] Crear panel de productos.
- [ ] Crear panel de promociones.
- [ ] Crear configuración del establecimiento.
- [ ] Implementar indicadores principales.
- [ ] Implementar filtros y búsquedas.

## FASE 4 — Gestión de turnos

- [ ] Conectar turnero con backend.
- [ ] Guardar reservas en SQL Server.
- [ ] Implementar selección de profesional.
- [ ] Implementar disponibilidad por empleado.
- [ ] Configurar horarios laborales.
- [ ] Configurar días no laborables.
- [ ] Implementar duración automática por servicio.
- [ ] Evitar reservas superpuestas.
- [ ] Implementar confirmación de reservas.
- [ ] Implementar cancelación.
- [ ] Implementar reprogramación.
- [ ] Implementar estados de turnos.
- [ ] Crear agenda diaria.
- [ ] Crear agenda semanal.
- [ ] Crear agenda mensual.
- [ ] Implementar historial de reservas.
- [ ] Implementar lista de espera.
- [ ] Implementar bloqueos de horarios.

## FASE 5 — Gestión de empleados

- [ ] Registrar empleados.
- [ ] Editar empleados.
- [ ] Desactivar empleados.
- [ ] Crear perfiles profesionales.
- [ ] Agregar fotografías.
- [ ] Asignar especialidades.
- [ ] Asignar servicios.
- [ ] Configurar horarios individuales.
- [ ] Registrar ausencias.
- [ ] Consultar agendas individuales.
- [ ] Registrar servicios realizados.
- [ ] Implementar cálculo de comisiones.

## FASE 6 — Gestión de clientes

- [ ] Crear registro de clientes.
- [ ] Editar información.
- [ ] Consultar historial de turnos.
- [ ] Consultar historial de compras.
- [ ] Registrar preferencias.
- [ ] Registrar observaciones.
- [ ] Implementar búsqueda de clientes.
- [ ] Identificar clientes frecuentes.
- [ ] Implementar programa de fidelización.
- [ ] Implementar puntos y recompensas.
- [ ] Implementar promociones personalizadas.

## FASE 7 — Gestión de servicios

- [ ] Crear servicios dinámicamente.
- [ ] Editar servicios.
- [ ] Eliminar o desactivar servicios.
- [ ] Crear categorías.
- [ ] Configurar precios.
- [ ] Configurar duración.
- [ ] Agregar imágenes.
- [ ] Asignar profesionales.
- [ ] Implementar promociones.
- [ ] Crear combos de servicios.

## FASE 8 — Productos e inventario

- [ ] Conectar catálogo con la base de datos.
- [ ] Implementar ABM de productos.
- [ ] Implementar categorías.
- [ ] Implementar control de stock.
- [ ] Registrar entradas de mercadería.
- [ ] Registrar salidas.
- [ ] Descontar stock automáticamente en ventas.
- [ ] Implementar alertas de stock bajo.
- [ ] Crear historial de movimientos.
- [ ] Implementar proveedores.
- [ ] Registrar compras y reposiciones.

## FASE 9 — Ventas y caja

- [ ] Crear módulo de punto de venta.
- [ ] Registrar ventas de servicios.
- [ ] Registrar ventas de productos.
- [ ] Combinar servicios y productos.
- [ ] Aplicar descuentos.
- [ ] Registrar métodos de pago.
- [ ] Implementar pagos parciales.
- [ ] Crear historial de ventas.
- [ ] Implementar anulación controlada.
- [ ] Crear apertura de caja.
- [ ] Crear cierre de caja.
- [ ] Registrar ingresos y egresos.
- [ ] Implementar arqueo.
- [ ] Crear comprobantes internos.
- [ ] Registrar gastos operativos.

## FASE 10 — Notificaciones

- [ ] Confirmaciones de turnos.
- [ ] Recordatorios automáticos.
- [ ] Avisos de cancelación.
- [ ] Avisos de reprogramación.
- [ ] Notificaciones por correo.
- [ ] Integración oficial con WhatsApp Business.
- [ ] Notificaciones administrativas.
- [ ] Promociones para clientes.
- [ ] Recordatorios personalizados.

## FASE 11 — Sitio público y personalización

- [ ] Completar presentación del equipo.
- [ ] Implementar galería de trabajos reales.
- [ ] Implementar fotografías antes/después.
- [ ] Reemplazar datos de demostración.
- [ ] Configurar dirección y horarios reales.
- [ ] Configurar redes sociales.
- [ ] Conectar catálogo con backend.
- [ ] Conectar productos con backend.
- [ ] Personalizar identidad visual.
- [ ] Permitir administrar textos e imágenes.
- [ ] Mejorar formulario de contacto.
- [ ] Implementar reseñas y testimonios.

## FASE 12 — Reportes y estadísticas

- [ ] Reportes diarios.
- [ ] Reportes semanales.
- [ ] Reportes mensuales.
- [ ] Reportes anuales.
- [ ] Estadísticas de turnos.
- [ ] Estadísticas de clientes.
- [ ] Estadísticas de servicios.
- [ ] Estadísticas de productos.
- [ ] Reportes de ingresos.
- [ ] Reportes de gastos.
- [ ] Reportes de comisiones.
- [ ] Exportación PDF.
- [ ] Exportación Excel.
- [ ] Exportación CSV.

## FASE 13 — Seguridad y mantenimiento

- [ ] Configurar HTTPS.
- [ ] Implementar validaciones completas.
- [ ] Proteger información personal.
- [ ] Implementar auditoría.
- [ ] Implementar registros de errores.
- [ ] Configurar copias de seguridad.
- [ ] Probar restauración de respaldos.
- [ ] Implementar política de retención de datos.
- [ ] Revisar permisos.
- [ ] Realizar pruebas de seguridad.
- [ ] Documentar procedimientos de recuperación.

## FASE 14 — Optimización y publicación

- [ ] Optimizar imágenes.
- [ ] Mejorar rendimiento.
- [ ] Revisar diseño responsive.
- [ ] Mejorar accesibilidad.
- [ ] Implementar SEO.
- [ ] Configurar metadatos.
- [ ] Configurar dominio.
- [ ] Configurar hosting.
- [ ] Publicar backend.
- [ ] Publicar frontend.
- [ ] Configurar base de datos de producción.
- [ ] Implementar entorno de pruebas.
- [ ] Realizar pruebas integrales.
- [ ] Realizar pruebas en dispositivos reales.
- [ ] Preparar documentación de instalación.
- [ ] Preparar manual de usuario.
- [ ] Preparar entrega al cliente.

---

# FUNCIONALIDADES FUTURAS

Estas funcionalidades quedan previstas para futuras versiones:

- [ ] Sistema multiempresa.
- [ ] Administración multisucursal.
- [ ] Reservas con seña.
- [ ] Integración con Mercado Pago.
- [ ] Integración con ARCA.
- [ ] Aplicación PWA.
- [ ] Aplicación móvil.
- [ ] Tarjetas de regalo.
- [ ] Planes de suscripción.
- [ ] Programa VIP.
- [ ] Sistema avanzado de comisiones.
- [ ] Dominio personalizado por establecimiento.
- [ ] Panel de estadísticas avanzado.

---

## Criterios para considerar terminado el proyecto

El sistema no se considerará listo para producción hasta cumplir con los siguientes requisitos:

1. Todos los datos importantes deben persistir en la base de datos.
2. Las reservas deben sincronizarse entre dispositivos.
3. Los horarios no deben poder reservarse simultáneamente.
4. Los permisos deben verificarse desde el backend.
5. Las operaciones administrativas deben estar protegidas.
6. Las ventas deben actualizar correctamente el inventario.
7. Los datos deben contar con copias de seguridad.
8. Los módulos principales deben superar las pruebas funcionales.
9. La interfaz debe funcionar correctamente en escritorio y dispositivos móviles.
10. El sistema debe estar publicado y configurado en un entorno seguro.

---

## Filosofía de desarrollo

El proyecto se desarrollará de manera modular.

Cada módulo deberá contar con:

- Componentes independientes.
- Servicios de comunicación con API.
- Validaciones.
- Manejo de errores.
- Integración con la base de datos cuando corresponda.
- Pruebas funcionales.
- Documentación.

Las funcionalidades se implementarán progresivamente, priorizando la seguridad, la consistencia de los datos y la experiencia del usuario.

El objetivo final es disponer de una plataforma profesional, escalable, configurable y reutilizable para diferentes establecimientos de peluquería y belleza.



## Notas

- Las imágenes actuales se cargan desde Unsplash (URLs externas) para mostrar el diseño. Se pueden reemplazar por fotos propias del salón.
- Los precios están en ARS (pesos argentinos) y son de ejemplo.
- El turnero y el carrito funcionan como demo en el navegador (sin servidor). Para producción real, conviene conectar un backend/base de datos.
