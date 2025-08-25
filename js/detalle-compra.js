function showDetail() {
    let cartRowHTML = '';
    let itemCount = 0;
    let total = 0;
    const cart = getCart();

    if (cart.length > 0) {
        itemCount = cart.length;
        cart.forEach(item => {
        const price = parseFloat(item.price) || 0;
        const quantity = parseFloat(item.quantity) || 0;
        const subtotal = price * quantity;

        cartRowHTML += `
        <div class="row mb-4 d-flex justify-content-between align-items-center">
            <div class="col-md-3 col-lg-3 col-xl-3">
            <h6 class="fw-bold text-dark name-libro">${item.name}</h6>
            </div>
            <div class="col-md-3 col-lg-3 col-xl-2 d-flex">
            <input min="1" name="quantity" value="${item.quantity}" type="number"
                class="form-control form-control-sm quantity-libro" onchange="updateCartItemQty(this)" data-id="${item.id}" />
            </div>
            <div class="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
            <h6 class="mb-0 price-libro text-info">₡${item.price.toFixed(2)}</h6>
            </div>
            <div class="col-md-1 col-lg-1 col-xl-1">
            <button type="button" class="btn btn-outline-danger" onclick="eliminarItem(${item.id})">
                <i class="bi bi-trash"></i>
            </button>
            </div>
            <div class="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
            <h6 class="mb-0 subtotal-libro text-success">₡${subtotal.toFixed(2)}</h6>
            </div>
        </div>
        <hr class="my-4">
        `;
        total += subtotal;
        });
    }

    document.getElementById("detail").innerHTML = cartRowHTML;
    document.getElementById("total-items").textContent = itemCount + " producto(s)";
    document.getElementById("total-compra").textContent = "₡" + total.toFixed(2);
    }

    function eliminarItem(idLibro) {
    let cartArray = getCart();
    if (cartArray.length > 0) {
        cartArray = cartArray.filter((item) => item.id !== idLibro);
        toastr.warning("Producto eliminado", "Carrito");
    } else {
        toastr.info("No hay productos en el carrito", "Carrito");
    }
    saveCart(cartArray);
    showDetail();
    }

    function updateCartItemQty(element) {
    const idLibro = element.dataset.id;
    const newQuantity = parseInt(element.value, 10);

    if (isNaN(newQuantity)) {
        toastr.error("La cantidad ingresada no es válida.", "Error de entrada");
        showDetail();
        return;
    }

    let cartArray = getCart();
    const itemIndex = cartArray.findIndex((obj) => obj.id == idLibro);

    if (itemIndex !== -1) {
        if (newQuantity < 1) {
        toastr.warning("La cantidad debe ser mayor o igual a 1.", "Advertencia");
        element.value = cartArray[itemIndex].quantity;
        } else {
        cartArray[itemIndex].quantity = newQuantity;
        saveCart(cartArray);
        showDetail();
        toastr.success(`Cantidad actualizada a ${newQuantity}.`, "Actualización exitosa");
        }
    } else {
        toastr.error("Producto no encontrado en el carrito.", "Error");
        showDetail();
    }
    }
