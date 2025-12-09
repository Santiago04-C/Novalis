# 💍 Bodas Perfectas

[![CI/CD Pipeline](https://github.com/TU-USUARIO/bodas-perfectas/actions/workflows/ci.yml/badge.svg)](https://github.com/TU-USUARIO/bodas-perfectas/actions)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)](https://TU-URL.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Plataforma web completa para la planificación de bodas, ofreciendo servicios de actividades recreativas y decoraciones personalizadas.

## 🔗 Enlaces Importantes

- **🌐 Demo en Vivo**: [https://TU-URL.vercel.app](https://TU-URL.vercel.app)
- **📊 Estado del Sistema**: [UptimeRobot Status](https://stats.uptimerobot.com/TU-ID)
- **🐙 Repositorio**: [GitHub](https://github.com/TU-USUARIO/bodas-perfectas)

## 🌟 Características

- **Catálogo de Actividades**: 44 opciones de entretenimiento incluyendo música en vivo, DJ, fotógrafos, animadores y más
- **Decoraciones Personalizadas**: 65 opciones de decoración desde arreglos florales hasta iluminación LED
- **Sistema de Carrito**: Gestión completa de servicios seleccionados con cantidades y fechas
- **Reserva de Servicios**: Sistema de fechas para servicios que requieren programación
- **Galería de Bodas**: Muestra de trabajos realizados con overlay interactivo
- **Formulario de Contacto**: Solicitud de cotizaciones personalizadas
- **Diseño Responsive**: Optimizado para dispositivos móviles, tablets y desktop
- **Redes Sociales**: Botones flotantes para WhatsApp e Instagram

## 🚀 Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, Animaciones)
- JavaScript Vanilla
- Google Fonts (Playfair Display, Montserrat)
- Unsplash (Imágenes de alta calidad)

## 📁 Estructura del Proyecto

```
bodas-perfectas/
├── index.html              # Página principal
├── actividades.html        # Catálogo de actividades
├── decoraciones.html       # Catálogo de decoraciones
├── galeria.html           # Galería de bodas realizadas
├── nosotros.html          # Información de la empresa
├── contacto.html          # Formulario de contacto
├── styles.css             # Estilos globales
├── script.js              # Lógica de la aplicación
└── README.md              # Documentación
```

## 🎨 Paleta de Colores

- **Principal**: `#E8C7BA` (Rosa pastel)
- **Secundario**: `#D4C8B8` (Beige)
- **Fondo**: `#FCFAF7` (Blanco cálido)
- **Acento**: `#EFE8E0` (Crema)
- **Texto**: `#2B2A2A` (Gris oscuro)

## 💻 Instalación y Uso

### Opción 1: Servidor Local Simple

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/bodas-perfectas.git
```

2. Navega al directorio:
```bash
cd bodas-perfectas
```

3. Abre `index.html` en tu navegador o usa un servidor local:
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server
```

4. Visita `http://localhost:8000` en tu navegador

### Opción 2: Docker (Recomendado)

#### Usando Docker Compose (Más fácil)
```bash
# Construir y levantar el contenedor
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

Visita `http://localhost:8080` en tu navegador

#### Usando Docker directamente
```bash
# Construir la imagen
docker build -t bodas-perfectas .

# Ejecutar el contenedor
docker run -d -p 8080:80 --name bodas-perfectas bodas-perfectas

# Ver logs
docker logs -f bodas-perfectas

# Detener y eliminar
docker stop bodas-perfectas
docker rm bodas-perfectas
```

### Opción 3: Despliegue en Vercel

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Despliega:
```bash
vercel
```

3. Sigue las instrucciones en pantalla

## 📱 Características Responsive

El sitio está optimizado para:
- 📱 Móviles (320px - 480px)
- 📱 Móviles grandes (481px - 768px)
- 💻 Tablets (769px - 1024px)
- 🖥️ Desktop (1025px+)
- 🖥️ Pantallas grandes (1440px+)

## 🛠️ Funcionalidades Principales

### Sistema de Carrito
- Agregar/eliminar servicios
- Ajustar cantidades para decoraciones
- Seleccionar fechas para servicios
- Cálculo automático de totales
- Persistencia visual del contador

### Filtros y Búsqueda
- Búsqueda por texto en tiempo real
- Filtros por categoría
- Ordenamiento de resultados
- Mensajes de "sin resultados"

### Modal de Detalles
- Vista ampliada de servicios
- Imágenes de alta calidad
- Lista de características
- Selección de fecha para servicios
- Botón de agregar al carrito

## 🎯 Categorías de Servicios

### Actividades
- 🎵 Música (DJ, Banda, Mariachi, Saxofonista, etc.)
- 🎭 Entretenimiento (Mago, Caricaturista, Bailarines, etc.)
- 📸 Fotografía (Fotógrafo, Videógrafo, Drone, Cabina 360)
- 🎲 Juegos (Jenga Gigante, Karaoke, Casino, etc.)

### Decoraciones
- 🌹 Flores (Rosas, Orquídeas, Peonías, Hortensias, etc.)
- 💡 Iluminación (LED, Velas, Guirnaldas, Proyectores)
- 🎀 Telas (Drapeados, Manteles, Cortinas, Dosel)
- 💎 Centros de Mesa (Cristal, Rústico, Moderno, Tropical)
- 🎈 Globos y Señalética

## 📞 Contacto

- **WhatsApp**: +57 300 123 4567
- **Instagram**: @bodasperfectas
- **Email**: info@bodasperfectas.com

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🔄 CI/CD Pipeline

El proyecto incluye un pipeline automatizado con GitHub Actions que:

- ✅ Valida HTML y CSS
- ✅ Verifica enlaces rotos
- ✅ Construye imagen Docker
- ✅ Ejecuta tests de estructura
- ✅ Cachea builds para mayor velocidad

Ver el archivo `.github/workflows/ci.yml` para más detalles.

## 📊 Monitoreo y Logs

### UptimeRobot
- Monitoreo 24/7 del sitio en producción
- Alertas automáticas por email/SMS
- Dashboard público de estado

### Vercel Analytics
- Métricas de rendimiento en tiempo real
- Core Web Vitals
- Análisis de tráfico y visitantes

### Docker Logs
```bash
# Ver logs en tiempo real
docker-compose logs -f

# Ver últimas 100 líneas
docker-compose logs --tail=100

# Logs de un servicio específico
docker-compose logs web
```

## ✨ Mejoras Recientes

- ✅ Corrección de desbordamiento de texto en modales
- ✅ Mejora de responsive design para móviles
- ✅ Optimización de scroll en modales de detalles
- ✅ Word-wrap mejorado para textos largos
- ✅ Control de altura máxima en modales
- ✅ Pipeline CI/CD con GitHub Actions
- ✅ Dockerización completa del proyecto
- ✅ Sistema de monitoreo implementado

## 🔮 Próximas Funcionalidades

- [ ] Backend con Node.js/Express
- [ ] Base de datos para servicios
- [ ] Sistema de autenticación
- [ ] Panel de administración
- [ ] Pasarela de pagos
- [ ] Sistema de reservas con calendario
- [ ] Notificaciones por email
- [ ] Chat en vivo

---

Hecho con ❤️ para hacer realidad bodas perfectas