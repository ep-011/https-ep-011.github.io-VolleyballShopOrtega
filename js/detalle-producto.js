    document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get("id");

    if (!idParam || isNaN(idParam)) {
        mostrarError();
        return;
    }

    const producto = productos.find(p => p.id == idParam);
    if (!producto) {
        mostrarError();
        return;
    }

    // Mostrar la tarjeta de detalle
    document.getElementById("detalle").classList.remove("d-none");

    // Asignar datos
    document.getElementById("title").textContent = producto.nombreProducto;
    document.getElementById("badgeCategoria").textContent = producto.categoria;
    document.getElementById("price").textContent = "₡" + producto.precio.toLocaleString();
    document.getElementById("stock").innerHTML = `Disponibles: <span class="text-success">${producto.stock}</span>`;
    document.getElementById("entrega").textContent = producto.tiempoEntrega;
    document.getElementById("envio").textContent = "₡" + producto.costoEnvio;

    // Descripción como lista
    const descList = document.getElementById("descripcion");
    descList.innerHTML = "";
    producto.descripcion.split(". ").forEach(p => {
        if (p.trim()) descList.innerHTML += `<li>${p.trim()}.</li>`;
    });

    // Reseñas
    const reseñas = document.getElementById("reviews");
    reseñas.innerHTML = "";
    if (producto.comentarios?.length > 0) {
        const ratings = producto.comentarios.map(c => c.rating);
        const promedio = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);

        document.getElementById("avgLabel").textContent = `(${promedio}/5)`;
        document.getElementById("stars").innerHTML = renderStars(promedio);

        producto.comentarios.forEach(c => {
        reseñas.innerHTML += `
            <div class="border rounded p-2 bg-light">
            <strong>${c.usuario}</strong>
            <span class="badge bg-success">${c.rating}/5</span><br>
            <small>${c.comentario}</small>
            </div>`;
        });
    } else {
        document.getElementById("stars").textContent = "Sin reseñas aún.";
    }

    // Galería de imágenes
    const galeriaInner = document.getElementById("galeria-inner");
    const galeriaIndicators = document.getElementById("galeria-indicators");
    galeriaInner.innerHTML = "";
    galeriaIndicators.innerHTML = "";

    producto.images.forEach((imgSrc, i) => {
        const activeClass = i === 0 ? "active" : "";
        galeriaIndicators.innerHTML += `<button type="button" data-bs-target="#galeria" data-bs-slide-to="${i}" class="${activeClass}" aria-label="Slide ${i + 1}"></button>`;
        galeriaInner.innerHTML += `
        <div class="carousel-item ${activeClass}">
            <img src="${imgSrc}" class="d-block w-100" alt="${producto.nombreProducto}">
        </div>`;
    });

    // Agregar al carrito (temporal: solo alerta)
    document.getElementById("btnComprar").addEventListener("click", () => {
        alert(`"${producto.nombreProducto}" agregado al carrito`);
    });
    });


    function mostrarError() {
    document.getElementById("notFound").classList.remove("d-none");
    document.getElementById("detalle").classList.add("d-none");
    }

    function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0));
    }
