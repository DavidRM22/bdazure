// Elementos del DOM
const form = document.getElementById('formProducto');
const mensaje = document.getElementById('mensaje');
const lista = document.getElementById('lista');
const countBadge = document.getElementById('countBadge');

// Evento de envío del formulario
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const producto = {
        nombre: document.getElementById('nombre').value.trim(),
        descripcion: document.getElementById('descripcion').value.trim(),
        precio: parseFloat(document.getElementById('precio').value),
        stock: parseInt(document.getElementById('stock').value)
    };

    // Validación
    if (!producto.nombre || isNaN(producto.precio) || isNaN(producto.stock)) {
        mostrarMensaje('Por favor completa todos los campos correctamente', 'error');
        return;
    }

    try {
        const res = await fetch('/productos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        });

        const data = await res.json();

        if (res.ok) {
            mostrarMensaje(data.mensaje || 'Producto guardado exitosamente', 'success');
            form.reset();
            cargarProductos();
        } else {
            mostrarMensaje(data.error || 'Error al guardar el producto', 'error');
        }
    } catch (error) {
        mostrarMensaje('Error de conexión. Intenta nuevamente.', 'error');
        console.error('Error:', error);
    }
});

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `message ${tipo}`;
    
    // Ocultar mensaje después de 4 segundos
    setTimeout(() => {
        mensaje.className = 'message';
    }, 4000);
}

// Función para cargar productos
async function cargarProductos() {
    try {
        const res = await fetch('/productos');
        const productos = await res.json();

        // Actualizar contador
        countBadge.textContent = productos.length;

        // Limpiar lista
        lista.innerHTML = '';

        if (productos.length === 0) {
            lista.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <p>No hay productos registrados</p>
                </div>
            `;
            return;
        }

        // Renderizar productos como tarjetas
        productos.forEach((p, index) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="product-icon">
                    <i class="fas fa-box"></i>
                </div>
                <h3>${escapeHtml(p.nombre)}</h3>
                <p class="description">${p.descripcion ? escapeHtml(p.descripcion) : 'Sin descripción'}</p>
                <div class="product-details">
                    <span class="detail price">
                        <i class="fas fa-soles-sign"></i>
                        S/. ${p.precio.toFixed(2)}
                    </span>
                    <span class="detail stock">
                        <i class="fas fa-warehouse"></i>
                        Stock: ${p.stock}
                    </span>
                </div>
            `;
            
            lista.appendChild(card);
        });
    } catch (error) {
        console.error('Error al cargar productos:', error);
        lista.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Error al cargar los productos</p>
            </div>
        `;
    }
}

// Función para escapar HTML y prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Cargar productos al inicio
document.addEventListener('DOMContentLoaded', cargarProductos);
