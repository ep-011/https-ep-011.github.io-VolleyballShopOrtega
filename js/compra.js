function saveCart(cartArray) {
    localStorage.setItem("compra", JSON.stringify(cartArray));
    console.log("Carrito guardado:", cartArray);
    }

    function getCart() {
    const cart = localStorage.getItem("compra");
    return cart ? JSON.parse(cart) : [];
    }

    function addToCart(idProducto) {
    const producto = books.find((p) => p._id == idProducto);
    if (!producto) {
        toastr.error("Producto no encontrado", "Error");
        return;
    }
    const cartItem = {
        id: producto._id,
        name: producto.title,
        price: producto.price,
        quantity: 1,
    };

    let cartArray = getCart();
    const indexItem = cartArray.findIndex((item) => item.id === idProducto);

    if (indexItem !== -1) {
        cartArray[indexItem].quantity += 1;
        toastr.info(
        `"${cartItem.name}" actualizado a ${cartArray[indexItem].quantity} unidades.`,
        "Carrito actualizado"
        );
    } else {
        cartArray.push(cartItem);
        toastr.success(`"${cartItem.name}" fue agregado al carrito.`, "Producto agregado");
    }

    saveCart(cartArray);
    }
    
    toastr.options = {
    "closeButton": true,
    "debug": false,
    "newestOnTop": false,
    "progressBar": true,
    "positionClass": "toast-bottom-right",
    "preventDuplicates": false,
    "onclick": null,
    "showDuration": "300",
    "hideDuration": "1000",
    "timeOut": "5000",
    "extendedTimeOut": "1000",
    "showEasing": "swing",
    "hideEasing": "linear",
    "showMethod": "fadeIn",
    "hideMethod": "fadeOut"
};