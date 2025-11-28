const productosDisponibles = [
    { id: 1, 
      nombre: "THE LIFE OF A SHOWGIRL MINT FAUX FUR COAT", 
      precio: 125000, 
      imagen: "./img/producto2.png",
      descripcion: "Mint green faux fur coat with clasp, metal taylor swift logo plate on interior back neck, and all over t.s. print logo printed in lining.cropped standard fit. shell: 50% acrylic, 50% polyester, lining: 97% polyester 3% elastane, limit 1 per order. dry clean only. taylor swift® ©2025 tas rights management, llc used by permission. all rights reserved."
    },
    { id: 2, 
      nombre: "THE LIFE OF A SHOWGIRL ALBUM COVER T-SHIRT", 
      precio: 45000, 
      imagen: "./img/producto3.png",
      descripcion: "Black t-shirt featuring he Life of a Showgirl album logo in orange sparkle and photo of Taylor Swift with orange sparkle border printed on front and The Life of A Showgirl album logo, Taylor Swift logo, and track list in orange sparkle print on mint green graphic on back. Oversized boxy fit. 100% Cotton. Limit 4 per order. Machine wash cold. Tumble dry low. Taylor Swift® ©2025 TAS Rights Management, LLC. Used By Permission. All Rights Reserved."
    },
    { id: 3, 
      nombre: "I'M IMMORTAL NOW BABY DOLLS BABY T-SHIRT", 
      precio: 40000, 
      imagen: "./img/producto1.jpeg",
      descripcion: "White and orange lurex ringer baby t-shirt featuring I'm immortal now song lyrics printed in black and baby dolls song lyrics in red sparkle print on front. Baby t-shirt fit. Body: 100% Cotton. Rib: 77% Polyester, 15% Viscose Rib, 5% Metallized Fiber, 3% Elastane"
    }
];

function obtenerIdDeLaURL() {
    const parametros = new URLSearchParams(window.location.search);
    return parametros.get('id'); 
}

function renderizarDetalle(producto) {
    const contenedor = document.getElementById('contenedor-merch');
    if (!contenedor) return; 

    contenedor.innerHTML = ''; 

    contenedor.innerHTML = `
        <article class="detalle-producto" data-id="${producto.id}">
            <h2>${producto.nombre}</h2>
            <div class="detalle-contenido">
                <img src="${producto.imagen}" alt="${producto.nombre}" class="detalle-imagen">
                <div class="detalle-info">
                    <p class="descripcion-completa">${producto.descripcion}</p>
                    <p class="precio-detalle">Precio: <strong>$${producto.precio.toLocaleString('es-AR')}</strong></p>
                    
                    <button class="botonCarritoGrande" data-id="${producto.id}">
                        Añadir al Carrito
                    </button>
                </div>
            </div>
            <p class="envio-info">SHIPS ON OR ABOUT OCTOBER 24, 2025</p>
        </article>
    `;
    const botonCarrito = document.querySelector('.botonCarritoGrande');
    if (botonCarrito) {
        botonCarrito.addEventListener('click', (e) => {
            const idProducto = e.target.getAttribute('data-id');
            agregarAlCarrito(idProducto); 
        });
    }
}

function renderizarCatalogoCompleto() {
    const contenedor = document.getElementById('contenedor-merch');
    if (!contenedor) return; 
    
    productosDisponibles.forEach(producto => {
        const article = document.createElement('article');
        article.classList.add('product');
        article.setAttribute('data-id', producto.id);
        
        article.innerHTML = `
            <h2>${producto.nombre}</h2>
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>$${producto.precio.toLocaleString('es-AR')}</h3>
            <button class="botonMasinfo">
                <a href="./merch.html?id=${producto.id}" class="info"> Más info</a>
            </button>
            <button class="botonCarrito" data-id="${producto.id}">
                <img src="img/shoppingcart.png" alt="shoppingcart">
            </button>
        `;

        contenedor.appendChild(article);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const idProducto = obtenerIdDeLaURL();

    if (idProducto) {
        const producto = productosDisponibles.find(p => p.id == parseInt(idProducto));

        if (producto) {
            renderizarDetalle(producto);
        } else {
            renderizarCatalogoCompleto(); 
        }
    } else {
        renderizarCatalogoCompleto();
    }
});
document.addEventListener('click', (e) => {
    const botonCarrito = e.target.closest('.botonCarrito');

    if (botonCarrito) {
        e.preventDefault(); 
        const productoCard = botonCarrito.closest('.product'); 
        
        if (productoCard) {
            const idSeleccionado = productoCard.getAttribute('data-id'); 
            
            agregarAlCarrito(idSeleccionado);
        }
    }
});