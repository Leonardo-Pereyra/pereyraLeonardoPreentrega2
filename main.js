const contenedor = document.getElementById("container");
const botonCarrito = document.getElementById("botonCarrito");
const carritoOculto = document.getElementById("carritoOculto");
const cerrarCarrito = document.getElementById("cerrarCarrito");
const carritoLista = document.getElementById("carritoLista");

let carrito = [];

function mostrarProductos() {
    ropa.forEach((producto) => {
        const crearCard = document.createElement("section");
        crearCard.classList.add("card");
        crearCard.innerHTML = `
            <img class="img" src="${producto.img}" alt="${producto.nombre}">
            <h2>${producto.nombre}</h2>
            <p>$${producto.precio}</p>
            <button class="boton-agregar">Agregar al carrito</button>
        `;

        crearCard.querySelector(".boton-agregar").addEventListener("click", () => {
            carrito.push(producto);
            mostrarCarrito();
        });

        contenedor.appendChild(crearCard);
    });
}

function mostrarCarrito() {
    carritoLista.innerHTML = "";

    if (carrito.length === 0) {
        carritoLista.innerHTML = "<p>No hay productos en el carrito</p>";
        return;
    }

    let total = 0;

    carrito.forEach((producto) => {
        const item = document.createElement("div");
        item.classList.add("item-carrito");
        item.innerHTML = `
            <img src="${producto.img}" alt="${producto.nombre}">
            <span>${producto.nombre}</span>
            <span>$${producto.precio}</span>
        `;
        carritoLista.appendChild(item);
        total += producto.precio;
    });

    const totalElemento = document.createElement("p");
    totalElemento.textContent = `Total: $${total}`;
    carritoLista.appendChild(totalElemento);

    const botonVaciar = document.createElement("button");
    botonVaciar.classList.add("boton-vaciar");
    botonVaciar.textContent = "Vaciar carrito";
    botonVaciar.addEventListener("click", () => {
        carrito = [];
        mostrarCarrito();
    });
    carritoLista.appendChild(botonVaciar);
}

botonCarrito.addEventListener("click", () => {
    carritoOculto.classList.add("visible");
    mostrarCarrito();
});

cerrarCarrito.addEventListener("click", () => {
    carritoOculto.classList.remove("visible");
});

mostrarProductos();