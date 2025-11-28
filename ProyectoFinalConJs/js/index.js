const productosDisponibles = [
    { id: 1, nombre: "THE LIFE OF A SHOWGIRL MINT FAUX FUR COAT", precio: 125000 },
    { id: 2, nombre: "THE LIFE OF A SHOWGIRL ALBUM COVER T-SHIRT", precio: 45000 },
    { id: 3, nombre: "I'M IMMORTAL NOW BABY DOLLS BABY T-SHIRT", precio: 40000 }
];
const botonesAgregar = document.querySelectorAll('.botonCarrito');
function agregarAlCarrito(productoId) {
    const productoSeleccionado = productosDisponibles.find(p => p.id == parseInt(productoId));

    if (!productoSeleccionado) {
        console.error("Producto no encontrado.");
        return;
    }
    const carritoActualJSON = localStorage.getItem('carrito');
    let carrito = carritoActualJSON ? JSON.parse(carritoActualJSON) : []; 
    const indiceExistente = carrito.findIndex(item => item.id === productoSeleccionado.id);

    if (indiceExistente > -1) {
        carrito[indiceExistente].cantidad += 1;
    } else {
        productoSeleccionado.cantidad = 1;
        carrito.push(productoSeleccionado);
    }
    localStorage.setItem('carrito', JSON.stringify(carrito)); 
    
    console.log(`Producto ${productoSeleccionado.nombre} añadido. Carrito actual:`, carrito);
    alert(`¡Se añadió ${productoSeleccionado.nombre} al carrito!`);
}
botonesAgregar.forEach(button => {
    button.addEventListener('click', (e) => {
        const productoCard = e.target.closest('.product'); 
        
        if (productoCard) {
            const idSeleccionado = productoCard.getAttribute('data-id'); 
            agregarAlCarrito(idSeleccionado);
        }
    });
});