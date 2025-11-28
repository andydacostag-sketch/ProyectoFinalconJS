function cargarYMostrarCarrito() {
    const contenedorProductos = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-carrito');
    
    contenedorProductos.innerHTML = ''; 

    const carritoActualJSON = localStorage.getItem('carrito');
    
    const carrito = carritoActualJSON ? JSON.parse(carritoActualJSON) : []; 

    if (carrito.length === 0) {
        contenedorProductos.innerHTML = '<p class="carrito-vacio">Tu carrito de compras está vacío. ¡Ve a la tienda a buscar algo!</p>';
        totalElemento.textContent = '$0.00';
        return; 
    }

    let totalPagar = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalPagar += subtotal;
        
        const itemHTML = document.createElement('article');
        itemHTML.classList.add('item-carrito-renderizado');
        
        const precioFormateado = item.precio.toLocaleString('es-AR');
        const subtotalFormateado = subtotal.toLocaleString('es-AR');

        itemHTML.innerHTML = `
            <h3 class="item-nombre">${item.nombre}</h3>
            <div class="item-detalles">
                <p>Precio Unitario: <strong>$${precioFormateado}</strong></p>
                <p class="cantidad">Cantidad: <span>${item.cantidad}</span></p>
                <p>Subtotal: <strong>$${subtotalFormateado}</strong></p>
            </div>
            <button class="btn-eliminar" data-id="${item.id}">Eliminar Artículo</button>
        `;
        
        contenedorProductos.appendChild(itemHTML);
    });

    totalElemento.textContent = `$${totalPagar.toLocaleString('es-AR')}`;
}
function vaciarCarrito() {
    localStorage.removeItem('carrito');
    cargarYMostrarCarrito();
}

cargarYMostrarCarrito();

const botonVaciar = document.getElementById('boton-vaciar-carrito');

if (botonVaciar) {
    botonVaciar.addEventListener('click', vaciarCarrito);
} else {
    console.error("Error: No se encontró el botón con ID 'boton-vaciar-carrito'.");
}