function agregarAlCarrito(productoId) {

    const productoSeleccionado = productosDisponibles.find(p => p.id == parseInt(productoId));

    if (!productoSeleccionado) {
        console.error("Error: Producto no encontrado con ID:", productoId);
        return;
    }

    const carritoActualJSON = localStorage.getItem('carrito');
    let carrito = carritoActualJSON ? JSON.parse(carritoActualJSON) : []; 

    const indiceExistente = carrito.findIndex(item => item.id === productoSeleccionado.id);

    if (indiceExistente > -1) {
        carrito[indiceExistente].cantidad += 1;
    } else {
        const nuevoProducto = { ...productoSeleccionado, cantidad: 1 };
        carrito.push(nuevoProducto);
    }

    localStorage.setItem('carrito', JSON.stringify(carrito)); 
    
    console.log(`Producto ${productoSeleccionado.nombre} añadido.`);
    alert(`¡Se añadió ${productoSeleccionado.nombre} al carrito!`);
}
