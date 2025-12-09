const actividades = [
    { 
        id: 1, 
        nombre: "DJ Profesional", 
        categoria: "musica", 
        descripcion: "DJ con equipo de sonido profesional y luces", 
        descripcionLarga: "DJ profesional con más de 10 años de experiencia en bodas. Incluye equipo de sonido de alta calidad, iluminación LED programable y biblioteca musical de más de 10,000 canciones.",
        precio: "$1.000.000", 
        icono: "🎧", 
        imagen: "https://images.unsplash.com/photo-1571266028243-d220c6e2e8e2?w=800&q=80",
        caracteristicas: [
            "4 horas de servicio continuo",
            "Equipo de sonido profesional (2000W)",
            "Iluminación LED programable",
            "Biblioteca musical actualizada",
            "Micrófono inalámbrico incluido",
            "Reunión previa para playlist personalizado"
        ]
    },
    { 
        id: 2, 
        nombre: "Banda en Vivo", 
        categoria: "musica", 
        descripcion: "Banda de música variada para amenizar tu boda", 
        descripcionLarga: "Banda profesional de 5 integrantes con repertorio variado: pop, rock, salsa, cumbia y más. Perfecta para mantener la pista de baile llena toda la noche.",
        precio: "$1.500.000", 
        icono: "🎸", 
        imagen: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
        caracteristicas: [
            "5 músicos profesionales",
            "3 horas de presentación",
            "Repertorio de más de 100 canciones",
            "Equipo de sonido incluido",
            "Vestuario elegante",
            "Posibilidad de aprender canción especial"
        ]
    },
    { 
        id: 3, 
        nombre: "Mariachi", 
        categoria: "musica", 
        descripcion: "Grupo de mariachi tradicional", 
        descripcionLarga: "Mariachi tradicional mexicano con trajes de gala. Ideal para ceremonia, recepción o serenata especial. Repertorio clásico y moderno.",
        precio: "$450.000", 
        icono: "🎺", 
        imagen: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
        caracteristicas: [
            "6 músicos con trajes de charro",
            "2 horas de servicio",
            "Repertorio tradicional y moderno",
            "Canciones románticas incluidas",
            "Disponible para ceremonia o recepción",
            "Serenata personalizada"
        ]
    },
    { id: 4, nombre: "Fotomatón", categoria: "entretenimiento", descripcion: "Cabina de fotos con accesorios divertidos", precio: "$900.000", icono: "📸", imagen: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" },
    { id: 5, nombre: "Mago", categoria: "entretenimiento", descripcion: "Espectáculo de magia para sorprender a tus invitados", precio: "$450.000", icono: "🎩", imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
    { id: 6, nombre: "Caricaturista", categoria: "entretenimiento", descripcion: "Artista que dibuja caricaturas de los invitados", precio: "$700.000", icono: "🎨", imagen: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80" },
    { id: 7, nombre: "Jenga Gigante", categoria: "juegos", descripcion: "Jenga en tamaño gigante para diversión garantizada", precio: "$350.000", icono: "🎲", imagen: "https://images.unsplash.com/photo-1611371805429-8b5c1b2c34ba?w=800&q=80" },
    { id: 8, nombre: "Karaoke", categoria: "musica", descripcion: "Sistema de karaoke profesional", precio: "$700.000", icono: "🎤", imagen: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80" },
    { id: 9, nombre: "Animador Infantil", categoria: "entretenimiento", descripcion: "Entretenimiento para los niños invitados", precio: "$650.000", icono: "🤹", imagen: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80" },
    { id: 10, nombre: "Fuegos Artificiales", categoria: "entretenimiento", descripcion: "Show pirotécnico para el momento especial", precio: "$950.000", icono: "🎆", imagen: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80" },
    { id: 23, nombre: "Saxofonista", categoria: "musica", descripcion: "Saxofonista profesional para ceremonia o cóctel", precio: "$1.000.000", icono: "🎷" },
    { id: 24, nombre: "Violinista", categoria: "musica", descripcion: "Violinista clásico para momentos especiales", precio: "$1.200.000", icono: "🎻" },
    { id: 25, nombre: "Cuarteto de Cuerdas", categoria: "musica", descripcion: "Cuarteto de música clásica elegante", precio: "$1.300.000", icono: "🎼" },
    { id: 26, nombre: "Grupo de Jazz", categoria: "musica", descripcion: "Banda de jazz para ambiente sofisticado", precio: "$1.500.000", icono: "�" },
    { id: 27, nombre: "Cantante Lírico", categoria: "musica", descripcion: "Voz profesional para ceremonia religiosa", precio: "$900.000", icono: "�" },
    { id: 28, nombre: "Fotógrafo Profesional", categoria: "fotografia", descripcion: "Cobertura completa con álbum digital", precio: "$1.400.000", icono: "📷" },
    { id: 29, nombre: "Videógrafo", categoria: "fotografia", descripcion: "Video cinematográfico de tu boda", precio: "$1.500.000", icono: "�" },
    { id: 30, nombre: "Drone para Fotos Aéreas", categoria: "fotografia", descripcion: "Tomas aéreas espectaculares", precio: "$450.000", icono: "🚁" },
    { id: 31, nombre: "Cabina 360", categoria: "fotografia", descripcion: "Fotos y videos en 360 grados", precio: "$1.300.000", icono: "📹" },
    { id: 32, nombre: "Bailarines Profesionales", categoria: "entretenimiento", descripcion: "Show de baile coreografiado", precio: "$950.000", icono: "💃" },
    { id: 33, nombre: "Mimo", categoria: "entretenimiento", descripcion: "Artista mimo para entretenimiento silencioso", precio: "$350.000", icono: "🎭" },
    { id: 34, nombre: "Bartender Flair", categoria: "entretenimiento", descripcion: "Bartender con show de malabares", precio: "$900.000", icono: "🍸" },
    { id: 35, nombre: "Cuentacuentos", categoria: "entretenimiento", descripcion: "Narrador de historias para niños", precio: "$450.000", icono: "📚" },
    { id: 36, nombre: "Pintacaritas", categoria: "entretenimiento", descripcion: "Maquillaje artístico para niños", precio: "$250.000", icono: "🎨" },
    { id: 37, nombre: "Globoflexia", categoria: "entretenimiento", descripcion: "Artista de figuras con globos", precio: "$350.000", icono: "🎈" },
    { id: 38, nombre: "Ajedrez Gigante", categoria: "juegos", descripcion: "Tablero de ajedrez en tamaño gigante", precio: "$450.000", icono: "♟️" },
    { id: 39, nombre: "Cornhole", categoria: "juegos", descripcion: "Juego de lanzamiento de bolsas", precio: "$280.000", icono: "🎯" },
    { id: 40, nombre: "Beer Pong", categoria: "juegos", descripcion: "Mesa profesional de beer pong", precio: "$250.000", icono: "🍺" },
    { id: 41, nombre: "Twister Gigante", categoria: "juegos", descripcion: "Twister en tamaño extra grande", precio: "$220.000", icono: "🌀" },
    { id: 42, nombre: "Dardos Gigantes", categoria: "juegos", descripcion: "Tablero de dardos inflable gigante", precio: "$300.000", icono: "🎯" },
    { id: 43, nombre: "Ruleta de Casino", categoria: "juegos", descripcion: "Mesa de ruleta profesional", precio: "$450.000", icono: "🎰" },
    { id: 44, nombre: "Mesa de Poker", categoria: "juegos", descripcion: "Mesa de poker con dealer profesional", precio: "$900.000", icono: "🃏" }
];

const decoraciones = [
    { 
        id: 11, 
        nombre: "Arreglo Floral Premium", 
        categoria: "flores", 
        descripcion: "Rosas y lirios en arreglo elegante", 
        descripcionLarga: "Arreglo floral de lujo con rosas importadas y lirios frescos. Diseño elegante y sofisticado perfecto para mesas principales o altar.",
        precio: "$1.000.000", 
        icono: "🌹", 
        imagen: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
        caracteristicas: [
            "Rosas premium importadas",
            "Lirios frescos de temporada",
            "Altura: 40-50 cm",
            "Incluye jarrón de cristal",
            "Follaje verde complementario",
            "Entrega e instalación incluida"
        ]
    },
    { 
        id: 12, 
        nombre: "Centro de Mesa Rústico", 
        categoria: "mesas", 
        descripcion: "Decoración con madera y flores silvestres", 
        descripcionLarga: "Centro de mesa estilo rústico con base de madera natural, flores silvestres y velas. Perfecto para bodas campestres o vintage.",
        precio: "$250.000", 
        icono: "🌿", 
        imagen: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=80",
        caracteristicas: [
            "Base de madera natural",
            "Flores silvestres de temporada",
            "Incluye 3 velas decorativas",
            "Dimensiones: 30x20 cm",
            "Estilo rústico-elegante",
            "Precio por unidad"
        ]
    },
    { id: 13, nombre: "Iluminación LED", categoria: "iluminacion", descripcion: "Sistema de luces LED programables", precio: "$450.000", icono: "💡", imagen: "https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=800&q=80" },
    { id: 14, nombre: "Telas Drapeadas", categoria: "telas", descripcion: "Telas elegantes para decorar el techo", precio: "$1.000.000", icono: "🎀", imagen: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80" },
    { id: 15, nombre: "Arco Floral", categoria: "flores", descripcion: "Arco decorado con flores naturales", precio: "$1.200.000", icono: "🌸", imagen: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80" },
    { id: 16, nombre: "Velas Decorativas", categoria: "iluminacion", descripcion: "Set de velas aromáticas y candelabros", precio: "$500.000", icono: "🕯️", imagen: "https://images.unsplash.com/photo-1602874801006-e24aa9be2e48?w=800&q=80" },
    { id: 17, nombre: "Camino de Pétalos", categoria: "flores", descripcion: "Pétalos de rosa para el pasillo", precio: "$350.000", icono: "🌺", imagen: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80" },
    { id: 18, nombre: "Sillas Decoradas", categoria: "telas", descripcion: "Fundas y lazos para sillas", precio: "$15.000", icono: "💺", imagen: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80" },
    { id: 19, nombre: "Guirnaldas Luminosas", categoria: "iluminacion", descripcion: "Luces tipo Edison para ambiente cálido", precio: "$450.000", icono: "✨", imagen: "https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=800&q=80" },
    { id: 20, nombre: "Centros de Mesa Cristal", categoria: "mesas", descripcion: "Elegantes centros con cristal y flores", precio: "$650.000", icono: "💎", imagen: "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?w=800&q=80" },
    { id: 21, nombre: "Cortinas de Luces", categoria: "iluminacion", descripcion: "Cortinas LED para fondo de ceremonia", precio: "$1.100.000", icono: "🌟", imagen: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80" },
    { id: 22, nombre: "Ramos de Novia", categoria: "flores", descripcion: "Ramo personalizado según preferencias", precio: "$750.000", icono: "💐", imagen: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80" },
    { id: 45, nombre: "Orquídeas Exóticas", categoria: "flores", descripcion: "Arreglos con orquídeas importadas", precio: "$950.000", icono: "🌺", imagen: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80" },
    { id: 46, nombre: "Girasoles Campestres", categoria: "flores", descripcion: "Decoración rústica con girasoles", precio: "$650.000", icono: "🌻", imagen: "https://images.unsplash.com/photo-1597848212624-e530bb5f0e00?w=800&q=80" },
    { id: 47, nombre: "Peonías Elegantes", categoria: "flores", descripcion: "Arreglos románticos con peonías", precio: "$1.200.000", icono: "🌸", imagen: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=800&q=80" },
    { id: 48, nombre: "Hortensias Azules", categoria: "flores", descripcion: "Centros de mesa con hortensias", precio: "$900.000", icono: "💐", imagen: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80" },
    { id: 49, nombre: "Eucalipto Decorativo", categoria: "flores", descripcion: "Ramas de eucalipto para decoración", precio: "$280.000", icono: "🌿", imagen: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=80" },
    { id: 50, nombre: "Flores Preservadas", categoria: "flores", descripcion: "Flores naturales preservadas duraderas", precio: "$950.000", icono: "🌹", imagen: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=800&q=80" },
    { id: 51, nombre: "Centro de Mesa Vintage", categoria: "mesas", descripcion: "Decoración estilo vintage con encaje", precio: "$500.000", icono: "🕰️" },
    { id: 52, nombre: "Centro de Mesa Moderno", categoria: "mesas", descripcion: "Diseño minimalista contemporáneo", precio: "$600.000", icono: "💎" },
    { id: 53, nombre: "Centro de Mesa Tropical", categoria: "mesas", descripcion: "Temática tropical con hojas de palma", precio: "$450.000", icono: "🌴" },
    { id: 54, nombre: "Centro de Mesa Marino", categoria: "mesas", descripcion: "Decoración con conchas y arena", precio: "$400.000", icono: "🐚" },
    { id: 55, nombre: "Candelabros Altos", categoria: "mesas", descripcion: "Candelabros elegantes de cristal", precio: "$450.000", icono: "🕯️" },
    { id: 56, nombre: "Jarrones de Cristal", categoria: "mesas", descripcion: "Set de jarrones transparentes", precio: "$350.000", icono: "🏺" },
    { id: 57, nombre: "Luces Colgantes", categoria: "iluminacion", descripcion: "Bombillas colgantes estilo industrial", precio: "$950.000", icono: "💡" },
    { id: 58, nombre: "Proyector de Gobo", categoria: "iluminacion", descripcion: "Proyección de iniciales o diseños", precio: "$900.000", icono: "🎆" },
    { id: 59, nombre: "Uplighting LED", categoria: "iluminacion", descripcion: "Iluminación ambiental de pared", precio: "$1.300.000", icono: "🌈" },
    { id: 60, nombre: "Luces de Hadas", categoria: "iluminacion", descripcion: "Luces pequeñas tipo estrellitas", precio: "$250.000", icono: "✨" },
    { id: 61, nombre: "Lámparas de Papel", categoria: "iluminacion", descripcion: "Lámparas chinas decorativas", precio: "$220.000", icono: "🏮" },
    { id: 62, nombre: "Velas Flotantes", categoria: "iluminacion", descripcion: "Velas en recipientes con agua", precio: "$380.000", icono: "🕯️" },
    { id: 63, nombre: "Manteles de Lino", categoria: "telas", descripcion: "Manteles de lino premium", precio: "$70.000", icono: "🧵" },
    { id: 64, nombre: "Caminos de Mesa", categoria: "telas", descripcion: "Caminos decorativos para mesas", precio: "$50.000", icono: "🎀" },
    { id: 65, nombre: "Cortinas Elegantes", categoria: "telas", descripcion: "Cortinas de tela para backdrop", precio: "$1.000.000", icono: "🎭" },
    { id: 66, nombre: "Cojines Decorativos", categoria: "telas", descripcion: "Cojines para lounge area", precio: "$90.000", icono: "🛋️" },
    { id: 67, nombre: "Alfombra Roja", categoria: "telas", descripcion: "Alfombra para entrada de novios", precio: "$650.000", icono: "🎪" },
    { id: 68, nombre: "Dosel Romántico", categoria: "telas", descripcion: "Dosel de tela para ceremonia", precio: "$1.500.000", icono: "⛺" },
    { id: 69, nombre: "Letras Luminosas", categoria: "señaletica", descripcion: "Letras gigantes con luces LED", precio: "$1.400.000", icono: "💡" },
    { id: 70, nombre: "Señalización Rústica", categoria: "señaletica", descripcion: "Carteles de madera personalizados", precio: "$280.000", icono: "🪧" },
    { id: 71, nombre: "Pizarras Decorativas", categoria: "señaletica", descripcion: "Pizarras con mensajes personalizados", precio: "$200.000", icono: "📋" },
    { id: 72, nombre: "Photocall Personalizado", categoria: "señaletica", descripcion: "Fondo decorativo para fotos", precio: "$900.000", icono: "📸" },
    { id: 73, nombre: "Globos con Helio", categoria: "globos", descripcion: "Arreglos de globos elegantes", precio: "$500.000", icono: "🎈" },
    { id: 74, nombre: "Arco de Globos", categoria: "globos", descripcion: "Arco decorativo con globos", precio: "$1.000.000", icono: "🎈" },
    { id: 75, nombre: "Globos Gigantes", categoria: "globos", descripcion: "Globos de 3 pies de diámetro", precio: "$250.000", icono: "🎈" }
];

let actividadesFiltradas = [...actividades];
let decoracionesFiltradas = [...decoraciones];
let carrito = [];

function renderizarActividades(items) {
    const grid = document.getElementById('actividadesGrid');
    
    if (items.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>No se encontraron actividades</h3>
                <p>Intenta con otros términos de búsqueda o explora todas nuestras opciones</p>
                <button class="clear-search-btn" onclick="limpiarBusquedaActividades()">Ver Todas las Actividades</button>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = items.map(item => `
        <div class="card" onclick="mostrarDetalle(${item.id})">
            <div class="card-image">
                ${item.imagen ? `<img src="${item.imagen}" alt="${item.nombre}" loading="lazy">` : `<div class="card-image-placeholder">${item.icono}</div>`}
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.nombre}</h3>
                <span class="card-category">${item.categoria}</span>
                <p class="card-description">${item.descripcion}</p>
                <div class="card-price">${item.precio}</div>
                <span class="ver-detalle">Ver detalles →</span>
            </div>
        </div>
    `).join('');
}

function renderizarDecoraciones(items) {
    const grid = document.getElementById('decoracionesGrid');
    
    if (items.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>No se encontraron decoraciones</h3>
                <p>Intenta con otros términos de búsqueda o explora todas nuestras opciones</p>
                <button class="clear-search-btn" onclick="limpiarBusquedaDecoraciones()">Ver Todas las Decoraciones</button>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = items.map(item => `
        <div class="card" onclick="mostrarDetalle(${item.id})">
            <div class="card-image">
                ${item.imagen ? `<img src="${item.imagen}" alt="${item.nombre}" loading="lazy">` : `<div class="card-image-placeholder">${item.icono}</div>`}
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.nombre}</h3>
                <span class="card-category">${item.categoria}</span>
                <p class="card-description">${item.descripcion}</p>
                <div class="card-price">${item.precio}</div>
                <span class="ver-detalle">Ver detalles →</span>
            </div>
        </div>
    `).join('');
}

function buscarActividades() {
    const searchTerm = document.getElementById('searchActividades').value.toLowerCase();
    actividadesFiltradas = actividades.filter(item => 
        item.nombre.toLowerCase().includes(searchTerm) ||
        item.descripcion.toLowerCase().includes(searchTerm) ||
        item.categoria.toLowerCase().includes(searchTerm)
    );
    renderizarActividades(actividadesFiltradas);
}

function buscarDecoraciones() {
    const searchTerm = document.getElementById('searchDecoraciones').value.toLowerCase();
    decoracionesFiltradas = decoraciones.filter(item => 
        item.nombre.toLowerCase().includes(searchTerm) ||
        item.descripcion.toLowerCase().includes(searchTerm) ||
        item.categoria.toLowerCase().includes(searchTerm)
    );
    renderizarDecoraciones(decoracionesFiltradas);
}

function filtrarActividades(categoria) {
    document.querySelectorAll('#actividades .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (categoria === 'todas') {
        actividadesFiltradas = [...actividades];
    } else {
        actividadesFiltradas = actividades.filter(item => item.categoria === categoria);
    }
    renderizarActividades(actividadesFiltradas);
}

function filtrarDecoraciones(categoria) {
    document.querySelectorAll('#decoraciones .filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (categoria === 'todas') {
        decoracionesFiltradas = [...decoraciones];
    } else {
        decoracionesFiltradas = decoraciones.filter(item => item.categoria === categoria);
    }
    renderizarDecoraciones(decoracionesFiltradas);
}

function agregarAlCarrito(itemId) {
    const todosLosItems = [...actividades, ...decoraciones];
    const item = todosLosItems.find(i => i.id === itemId);
    
    if (!item) return;
    
    const itemExistente = carrito.find(i => i.id === itemId);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            ...item,
            cantidad: 1
        });
    }
    
    actualizarCarrito();
    mostrarNotificacion(`${item.icono} ${item.nombre} agregado al carrito`);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function cambiarCantidad(index, cambio) {
    carrito[index].cantidad += cambio;
    
    if (carrito[index].cantidad <= 0) {
        eliminarDelCarrito(index);
    } else {
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    const cartCount = document.getElementById('cartCount');
    const carritoItems = document.getElementById('carritoItems');
    const carritoTotal = document.getElementById('carritoTotal');
    
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
        carritoTotal.textContent = '$0';
        return;
    }
    
    carritoItems.innerHTML = carrito.map((item, index) => {
        const esServicio = item.fecha !== undefined;
        const cantidadControles = esServicio ? '' : `
            <div class="carrito-item-cantidad">
                <button onclick="cambiarCantidad(${index}, -1)">-</button>
                <span>${item.cantidad}</span>
                <button onclick="cambiarCantidad(${index}, 1)">+</button>
            </div>
        `;
        
        return `
            <div class="carrito-item">
                <div class="carrito-item-image">${item.icono}</div>
                <div class="carrito-item-info">
                    <h4>${item.nombre}</h4>
                    ${item.fecha ? `<p style="font-size: 0.85rem; color: #D4C8B8;">📅 ${item.fecha}</p>` : ''}
                    <p class="carrito-item-precio">${item.precio}</p>
                </div>
                ${cantidadControles}
                <button class="carrito-item-eliminar" onclick="eliminarDelCarrito(${index})">🗑️</button>
            </div>
        `;
    }).join('');
    
    const total = carrito.reduce((sum, item) => {
        const precio = parseFloat(item.precio.replace(/[$,]/g, ''));
        return sum + (precio * item.cantidad);
    }, 0);
    
    carritoTotal.textContent = `$${total.toFixed(2)}`;
}

function toggleCarrito() {
    const modal = document.getElementById('carritoModal');
    modal.classList.toggle('show');
}

window.onclick = function(event) {
    const modal = document.getElementById('carritoModal');
    if (event.target === modal) {
        modal.classList.remove('show');
    }
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = document.getElementById('carritoTotal').textContent;
    const items = carrito.map(item => `${item.cantidad}x ${item.nombre}`).join('\n');
    
    alert(`¡Gracias por tu compra!\n\nResumen:\n${items}\n\nTotal: ${total}\n\nEn una versión completa, aquí procesaríamos el pago.`);
    
    carrito = [];
    actualizarCarrito();
    toggleCarrito();
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notificacion.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 2000);
}

let itemDetalleActual = null;

function mostrarDetalle(itemId) {
    const todosLosItems = [...actividades, ...decoraciones];
    const item = todosLosItems.find(i => i.id === itemId);
    
    if (!item) return;
    
    itemDetalleActual = item;
    
    document.getElementById('detalleNombre').textContent = item.nombre;
    document.getElementById('detalleCategoria').textContent = item.categoria;
    document.getElementById('detalleDescripcion').textContent = item.descripcionLarga || item.descripcion;
    document.getElementById('detallePrecio').textContent = item.precio;
    
    const imagenElement = document.getElementById('detalleImagen');
    if (item.imagen) {
        imagenElement.src = item.imagen;
        imagenElement.alt = item.nombre;
    }
    
    const caracteristicas = document.getElementById('detalleCaracteristicas');
    if (item.caracteristicas) {
        caracteristicas.innerHTML = `
            <h4>Características:</h4>
            <ul>
                ${item.caracteristicas.map(c => `<li>${c}</li>`).join('')}
            </ul>
        `;
    } else {
        caracteristicas.innerHTML = '';
    }
    
    const fechaDiv = document.getElementById('detalleFecha');
    const esServicio = ['musica', 'entretenimiento', 'fotografia', 'juegos'].includes(item.categoria);
    
    if (esServicio) {
        fechaDiv.style.display = 'block';
        const hoy = new Date().toISOString().split('T')[0];
        document.getElementById('fechaServicio').setAttribute('min', hoy);
    } else {
        fechaDiv.style.display = 'none';
    }
    
    document.getElementById('detalleModal').classList.add('show');
}

function cerrarDetalle() {
    document.getElementById('detalleModal').classList.remove('show');
    itemDetalleActual = null;
}

function agregarDesdeDetalle() {
    if (!itemDetalleActual) return;
    
    const esServicio = ['musica', 'entretenimiento', 'fotografia', 'juegos'].includes(itemDetalleActual.categoria);
    
    if (esServicio) {
        const fechaInput = document.getElementById('fechaServicio');
        if (!fechaInput.value) {
            alert('Por favor selecciona la fecha del servicio');
            return;
        }
        
        const itemExistente = carrito.find(i => i.id === itemDetalleActual.id && i.fecha === fechaInput.value);
        
        if (itemExistente) {
            alert('Este servicio ya está reservado para esta fecha');
            return;
        }
        
        carrito.push({
            ...itemDetalleActual,
            cantidad: 1,
            fecha: fechaInput.value
        });
    } else {
        const itemExistente = carrito.find(i => i.id === itemDetalleActual.id);
        
        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carrito.push({
                ...itemDetalleActual,
                cantidad: 1
            });
        }
    }
    
    actualizarCarrito();
    mostrarNotificacion(`${itemDetalleActual.icono} ${itemDetalleActual.nombre} agregado al carrito`);
    cerrarDetalle();
}

window.onclick = function(event) {
    const carritoModal = document.getElementById('carritoModal');
    const detalleModal = document.getElementById('detalleModal');
    
    if (event.target === carritoModal) {
        carritoModal.classList.remove('show');
    }
    
    if (event.target === detalleModal) {
        cerrarDetalle();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarActividades(actividades);
    renderizarDecoraciones(decoraciones);
    actualizarCarrito();
    
    document.getElementById('searchActividades').addEventListener('input', buscarActividades);
    document.getElementById('searchDecoraciones').addEventListener('input', buscarDecoraciones);
    
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            nombre: document.getElementById('nombre').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            fechaBoda: document.getElementById('fechaBoda').value,
            invitados: document.getElementById('invitados').value,
            presupuesto: document.getElementById('presupuesto').value,
            mensaje: document.getElementById('mensaje').value
        };
        
        console.log('Datos del formulario:', formData);
        
        alert('¡Gracias por tu solicitud! Nos pondremos en contacto contigo pronto.\n\nEn una versión completa, estos datos se enviarían a tu servidor.');
        
        contactForm.reset();
    });
});


// FAQ Toggle
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Cerrar todos los FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Abrir el clickeado si no estaba activo
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Limpiar búsquedas
function limpiarBusquedaActividades() {
    document.getElementById('searchActividades').value = '';
    actividadesFiltradas = [...actividades];
    renderizarActividades(actividadesFiltradas);
}

function limpiarBusquedaDecoraciones() {
    document.getElementById('searchDecoraciones').value = '';
    decoracionesFiltradas = [...decoraciones];
    renderizarDecoraciones(decoracionesFiltradas);
}

// Navbar sticky con efecto
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});




// Initialize Vercel Web Analytics
import { initializeAnalytics } from './analytics.js';
initializeAnalytics();
