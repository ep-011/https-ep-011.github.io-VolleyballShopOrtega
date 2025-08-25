    document.addEventListener("DOMContentLoaded", () => {
    displayProductos(productos);
    cargarCategorias();

    const filtro = document.getElementById("filter");
    filtro.addEventListener("change", () => {
        const categoriaSeleccionada = filtro.value;
        const productosFiltrados = categoriaSeleccionada === "all"
        ? productos
        : productos.filter(p => p.categoria === categoriaSeleccionada);

        displayProductos(productosFiltrados);
    });
    });

    function displayProductos(lista) {
    const productolist = document.getElementById("producto-list");
    productolist.innerHTML = "";

    lista.forEach(producto => {
        const col = document.createElement("div");
        col.classList.add("col-md-4", "col-sm-6", "mb-4");
        col.innerHTML = `
        <div class="card h-100 shadow border-0">
            <img src="${producto.images[0]}" class="card-img-top img-fluid" alt="${producto.nombreProducto}" style="height: 200px; object-fit: contain; background-color: #f8f9fa;">
            <div class="card-body d-flex flex-column">
            <h5 class="card-title text-center fw-bold text-primary">${producto.nombreProducto}</h5>
            <p class="card-text text-center small text-muted">₡${producto.precio.toLocaleString()}</p>
            <p class="card-text text-center text-secondary small">${producto.descripcion.substring(0, 100)}...</p>
            <div class="mt-auto d-grid gap-2 d-md-flex justify-content-md-end">
                
            <button class="btn btn-primary" onclick="detalleProducto(${producto.id})">
            Ver Producto
            </button>
            </div>
            </div>
        </div>
        `;

        productolist.appendChild(col);
    });
    }

    function detalleProducto(id) {
    window.location.href = `detalle-producto.html?id=${id}`;
    }

    function comprarProducto(id) {
    addToCart(id);
    const $card = $(`.libro-item button[onclick="comprarProducto(${id})"]`).closest(".libro-item");
    const $title = $card.find('.libro-name');
    $title.toggle("drop", { direction: "up" }, 500);
    setTimeout(() => {
        $title.show("drop", { direction: "down" }, 400);
    }, 1200);
    }

    function cargarCategorias() {
    const select = document.getElementById("filter");
    const categorias = new Set();

    productos.forEach(producto => {
        categorias.add(producto.categoria);
    });

    for (const categoria of categorias) {
        const opcion = document.createElement("option");
        opcion.value = categoria;
        opcion.textContent = categoria;
        select.appendChild(opcion);
    }
    }
