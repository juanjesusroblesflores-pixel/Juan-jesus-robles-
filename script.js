/**
 * ==========================================================================
 * LÓGICA DE APLICACIÓN - JUAN JESÚS ROBLES FLORES (CATERING & EVENTOS)
 * ==========================================================================
 */

// Número de WhatsApp de destino (Código de país Bolivia 591 + 61520364)
const TELEFONO_WHATSAPP = "59161520364";

// Catálogo de platillos y paquetes económicos (de Bs. 200 para abajo)
const productosEvento = [
    {
        id: 1,
        nombre: "Paquete Pollo al Horno Económico (10 Personas)",
        categoria: "buffet",
        precio: 185,
        porciones: "10 platos",
        descripcion: "10 presas de pollo dorado al horno con hierbas, acompañado de arroz primavera, papa al horno y ensalada fresca.",
        imagen: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80",
        destacado: "Súper Oferta"
    },
    {
        id: 2,
        nombre: "Combo 80 Salteñitas y Empanadas de Coctel",
        categoria: "bocaditos",
        precio: 140,
        porciones: "80 unidades",
        descripcion: "40 mini salteñas jugosas de pollo y 40 empanaditas fritas de queso con llajua artesanal lista para servir en tu reunión.",
        imagen: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
        destacado: "Más Pedido"
    },
    {
        id: 3,
        nombre: "Mini Parrillada Mixta (6 Personas)",
        categoria: "parrilla",
        precio: 195,
        porciones: "6 personas",
        descripcion: "Corte de res a la parrilla, chorizos parrilleros, alitas al limón, yuca cocida, arroz con queso y salsa chimichurri.",
        imagen: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
        destacado: "Menos de Bs. 200"
    },
    {
        id: 4,
        nombre: "Fuente de Lasaña Casera de Pollo o Carne (10 Porciones)",
        categoria: "buffet",
        precio: 190,
        porciones: "10 porciones",
        descripcion: "Fuente de lasaña gratinada con abundante queso mozzarella, salsa boloñesa tradicional y pan al ajo tostado.",
        imagen: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80",
        destacado: "Favorito"
    },
    {
        id: 5,
        nombre: "Bandeja de 60 Mini Sándwiches de Pollo y Jamón",
        categoria: "bocaditos",
        precio: 130,
        porciones: "60 unidades",
        descripcion: "Panecillos suaves rellenos de pollo desmenuzado con apio y jamón con queso crema, ideales para cumpleaños.",
        imagen: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        destacado: "Económico"
    },
    {
        id: 6,
        nombre: "Mesa Dulce & Refrescos (30 Personas)",
        categoria: "postres",
        precio: 150,
        porciones: "35 postres + 10 L",
        descripcion: "35 vasos individuales de gelatina con crema, arroz con leche y flan, más 10 litros de limonada fresca o chicha.",
        imagen: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
        destacado: "Combo Ahorro"
    },
    {
        id: 7,
        nombre: "Paquete Majadito Batido o Tostado (12 Personas)",
        categoria: "buffet",
        precio: 165,
        porciones: "12 platos",
        descripcion: "Tradicional majadito de charque o pollo acompañado de plátano frito dulce, huevo frito y ensalada de tomate y cebolla.",
        imagen: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
        destacado: "Típico"
    },
    {
        id: 8,
        nombre: "Combo 100 Bocaditos Fritos Mixtos (Cuñapés y Tequeños)",
        categoria: "bocaditos",
        precio: 155,
        porciones: "100 unidades",
        descripcion: "40 cuñapés horneados calentitos, 30 tequeños de queso y 30 bolitas de yuca con queso acompañados de salsa tártara.",
        imagen: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80",
        destacado: "Nuevo"
    },
    {
        id: 9,
        nombre: "Paquete Alitas BBQ y Picantes (50 Unidades)",
        categoria: "parrilla",
        precio: 160,
        porciones: "50 alitas + papas",
        descripcion: "50 alitas crujientes bañadas en salsa BBQ y miel mostaza, acompañadas de bastones de papa frita y aderezo ranch.",
        imagen: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80",
        destacado: "Ideal Jóvenes"
    },
    {
        id: 10,
        nombre: "Torta de Cumpleaños + 30 Cupcakes Decorados",
        categoria: "postres",
        precio: 180,
        porciones: "45 porciones",
        descripcion: "Torta húmeda de chocolate o tres leches para 15 personas más 30 cupcakes con crema chantilly a elección.",
        imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
        destacado: "Cumpleaños"
    },
    {
        id: 11,
        nombre: "Paquete Picante de Pollo Criollo (10 Personas)",
        categoria: "buffet",
        precio: 175,
        porciones: "10 platos",
        descripcion: "Jugoso picante de pollo en salsa roja suave, servido con arroz blanco graneado, papa blanca y chuño phuti.",
        imagen: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
        destacado: "Casero"
    },
    {
        id: 12,
        nombre: "Pack 20 Litros de Bebidas Naturales para Evento",
        categoria: "postres",
        precio: 95,
        porciones: "80 vasos aprox.",
        descripcion: "20 litros de refresco natural a elección (mocochinchi, limonada con hierbabuena o maracuyá) entregados bien fríos.",
        imagen: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
        destacado: "Súper Precio"
    }
];

// Estado del carrito de compras
let carrito = [];

/**
 * Inicializa la página al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    renderizarCatalogo('todos');
    actualizarCarritoUI();

    const hoy = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('event-date');
    if (dateInput) {
        dateInput.setAttribute('min', hoy);
    }
});

/**
 * Renderiza las tarjetas de productos en el catálogo según la categoría
 */
function renderizarCatalogo(categoria) {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtrados = categoria === 'todos'
        ? productosEvento
        : productosEvento.filter(p => p.categoria === categoria);

    filtrados.forEach(prod => {
        const badgeHTML = prod.destacado
            ? `<span class="absolute top-4 left-4 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">${prod.destacado}</span>`
            : '';

        const card = document.createElement('article');
        card.className = "menu-card rounded-2xl overflow-hidden border shadow-sm flex flex-col";
        card.innerHTML = `
            <div class="relative h-56 overflow-hidden bg-emerald-100">
                <img src="${prod.imagen}" 
                     onerror="this.src='https://placehold.co/600x400/fbcfe8/14532d?text=${encodeURIComponent(prod.nombre)}'"
                     alt="${prod.nombre}" 
                     class="w-full h-full object-cover transition duration-500 hover:scale-105">
                ${badgeHTML}
                <span class="absolute bottom-3 right-3 bg-emerald-950/90 backdrop-blur-xs text-pink-100 text-xs font-medium px-3 py-1 rounded-lg">
                    <i class="fa-solid fa-users text-pink-300 mr-1"></i> ${prod.porciones}
                </span>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <h3 class="font-bold text-xl text-emerald-950 mb-2 leading-snug">${prod.nombre}</h3>
                    <p class="text-sm text-stone-600 leading-relaxed mb-5">${prod.descripcion}</p>
                </div>
                <div class="pt-4 border-t border-pink-100 flex items-center justify-between gap-3">
                    <div>
                        <span class="text-xs text-emerald-700 font-medium block">Precio paquete</span>
                        <span class="text-2xl font-bold text-pink-600">Bs. ${prod.precio}</span>
                    </div>
                    <button onclick="agregarAlCarrito(${prod.id})" 
                            class="bg-emerald-700 hover:bg-pink-600 active:scale-95 text-white text-sm font-semibold px-4 py-3 rounded-xl transition flex items-center gap-2 shadow-sm cursor-pointer">
                        <i class="fa-solid fa-plus"></i>
                        <span>Agregar</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

/**
 * Filtra el catálogo y actualiza el estado visual de los botones
 */
function filterMenu(categoria) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.cat === categoria) {
            btn.className = "filter-btn active px-5 py-2.5 rounded-full text-sm font-semibold bg-pink-600 text-white shadow-sm transition cursor-pointer";
        } else {
            btn.className = "filter-btn px-5 py-2.5 rounded-full text-sm font-semibold bg-white text-emerald-900 border border-emerald-200 hover:border-pink-400 transition cursor-pointer";
        }
    });
    renderizarCatalogo(categoria);
}

/**
 * Agrega un producto al carrito o incrementa su cantidad
 */
function agregarAlCarrito(id) {
    const producto = productosEvento.find(p => p.id === id);
    if (!producto) return;

    const existente = carrito.find(item => item.id === id);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    actualizarCarritoUI();
    mostrarToast(`"${producto.nombre}" agregado a tu pedido`);
}

/**
 * Modifica la cantidad de un producto en el carrito (+1 o -1)
 */
function cambiarCantidad(id, delta) {
    const index = carrito.findIndex(item => item.id === id);
    if (index === -1) return;

    carrito[index].cantidad += delta;
    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    actualizarCarritoUI();
}

/**
 * Actualiza la interfaz del panel lateral del carrito y los totales
 */
function actualizarCarritoUI() {
    const container = document.getElementById('cart-items-container');
    const badge = document.getElementById('cart-badge');
    const totalItemsEl = document.getElementById('cart-total-items');
    const totalPriceEl = document.getElementById('cart-total-price');

    const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const precioTotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

    badge.textContent = cantidadTotal;
    totalItemsEl.textContent = cantidadTotal;
    totalPriceEl.textContent = `Bs. ${precioTotal.toLocaleString('es-BO')}`;

    if (carrito.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 px-4 bg-white rounded-2xl border border-dashed border-pink-300">
                <i class="fa-solid fa-utensils text-3xl text-pink-300 mb-2"></i>
                <p class="text-sm text-emerald-900 font-medium">Aún no has agregado paquetes a tu evento.</p>
                <p class="text-xs text-stone-500 mt-1">Explora el menú y presiona "Agregar".</p>
            </div>
        `;
        return;
    }

    container.innerHTML = carrito.map(item => `
        <div class="flex items-center justify-between gap-3 p-3 bg-white rounded-xl border border-pink-200">
            <div class="flex-1 min-w-0">
                <h5 class="text-sm font-bold text-emerald-950 truncate">${item.nombre}</h5>
                <p class="text-xs text-pink-600 font-semibold">Bs. ${item.precio} c/u &bull; Subtotal: Bs. ${item.precio * item.cantidad}</p>
            </div>
            <div class="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg p-1">
                <button onclick="cambiarCantidad(${item.id}, -1)" class="w-7 h-7 rounded-md hover:bg-pink-100 text-emerald-900 font-bold flex items-center justify-center cursor-pointer">-</button>
                <span class="text-sm font-bold w-5 text-center">${item.cantidad}</span>
                <button onclick="cambiarCantidad(${item.id}, 1)" class="w-7 h-7 rounded-md hover:bg-pink-100 text-emerald-900 font-bold flex items-center justify-center cursor-pointer">+</button>
            </div>
        </div>
    `).join('');
}

/**
 * Abre o cierra el panel lateral del carrito
 */
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    const isClosed = drawer.classList.contains('translate-x-full');

    if (isClosed) {
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        drawer.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    }
}

/**
 * Muestra una notificación temporal (Toast)
 */
function mostrarToast(mensaje) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = mensaje;
    toast.classList.remove('translate-y-20', 'opacity-0');

    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 2600);
}

/**
 * Construye el mensaje completo del pedido y redirige a WhatsApp (61520364)
 */
function enviarPedidoWhatsApp() {
    const nombre = document.getElementById('client-name').value.trim();
    const fecha = document.getElementById('event-date').value;
    const hora = document.getElementById('event-time').value;
    const direccion = document.getElementById('event-address').value.trim();
    const notas = document.getElementById('event-notes').value.trim();
    const errorMsg = document.getElementById('form-error-msg');

    if (carrito.length === 0 || !nombre || !fecha || !direccion) {
        errorMsg.classList.remove('hidden');
        return;
    }

    errorMsg.classList.add('hidden');

    let listaProductosTexto = "";
    let totalGeneral = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;
        listaProductosTexto += `• ${item.cantidad}x ${item.nombre} (Bs. ${subtotal})\n`;
    });

    const mensaje = 
`🍽️ *NUEVO PEDIDO DE EVENTO - JUAN JESÚS ROBLES FLORES* 🍽️
👨‍💼 *Administrador:* Juan Jesús Robles Flores
👤 *Cliente:* ${nombre}
📅 *Fecha del Evento:* ${fecha}
⏰ *Hora:* ${hora || 'Por confirmar'}
📍 *Dirección:* ${direccion}
${notas ? `📝 *Notas:* ${notas}\n` : ''}
📋 *DETALLE DEL MENÚ:*
${listaProductosTexto}
💰 *TOTAL ESTIMADO:* Bs. ${totalGeneral.toLocaleString('es-BO')}
_Hola Juan Jesús, me gustaría confirmar disponibilidad y coordinar la reserva de este pedido._`;

    const urlWhatsApp = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsApp, '_blank');
}

/**
 * Abre chat directo de WhatsApp al 61520364 para consultas rápidas
 */
function consultaRapidaWhatsApp() {
    const mensajeConsulta = "Hola *Juan Jesús Robles Flores*, quisiera hacer una consulta sobre sus paquetes de comida y catering para eventos.";
    const urlWhatsApp = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensajeConsulta)}`;
    window.open(urlWhatsApp, '_blank');
}
