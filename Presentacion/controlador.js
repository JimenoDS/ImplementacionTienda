// presentacion/controlador.js
const servicio = new ProductoServicio();

function agregarLinea() {
    // 1. Obtener valores
    const nombre = document.getElementById('txtProducto').value;
    const cantidad = document.getElementById('txtCantidad').value;
    const precio = document.getElementById('txtPrecio').value;

    // 2. Llamar a la lógica
    const resultado = servicio.agregarLineaFactura(nombre, cantidad, precio);

    // 3. Si se agregó bien, actualizamos todo
    if (resultado) {
        actualizarTabla();
        actualizarTotales();
        limpiarInputs();
    }
}

function actualizarTabla() {
    const cuerpo = document.getElementById('cuerpoTabla');
    cuerpo.innerHTML = ""; // Limpiar
    
    const lista = servicio.obtenerDetalles();

    lista.forEach(item => {
        cuerpo.innerHTML += `
            <tr>
                <td>${item.cantidad}</td>
                <td>${item.nombre}</td>
                <td>$${item.precioUnitario.toFixed(2)}</td>
                <td>$${item.totalLinea.toFixed(2)}</td>
            </tr>
        `;
    });
}

function actualizarTotales() {
    // Pedimos a la lógica que calcule los impuestos y totales
    const totales = servicio.calcularTotalesFactura();

    document.getElementById('lblSubtotal').innerText = `$${totales.subtotal}`;
    document.getElementById('lblIva').innerText = `$${totales.iva}`;
    document.getElementById('lblTotal').innerText = `$${totales.total}`;
}

function limpiarInputs() {
    document.getElementById('txtProducto').value = "";
    document.getElementById('txtCantidad').value = "";
    document.getElementById('txtPrecio').value = "";
    document.getElementById('txtProducto').focus(); // Poner cursor en nombre
}