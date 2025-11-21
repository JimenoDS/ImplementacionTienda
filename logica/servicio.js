// logica/servicio.js
class ProductoServicio {
    constructor() {
        this.repositorio = new ProductoRepositorio();
    }

    agregarLineaFactura(nombre, cantidad, precioUnitario) {
        // Validaciones
        if (!nombre || cantidad <= 0 || precioUnitario <= 0) {
            alert("Por favor ingrese datos válidos (nombre, cantidad y precio mayor a 0).");
            return null;
        }

        const cant = parseInt(cantidad);
        const precio = parseFloat(precioUnitario);
        const totalLinea = cant * precio;

        // Objeto "Detalle de Factura"
        const detalle = {
            nombre: nombre,
            cantidad: cant,
            precioUnitario: precio,
            totalLinea: totalLinea
        };

        this.repositorio.guardar(detalle);
        return detalle;
    }

    // Nueva función para obtener los totales generales
    calcularTotalesFactura() {
        const productos = this.repositorio.obtenerTodos();
        let subtotalGeneral = 0;

        // Recorremos todos los productos guardados para sumar
        productos.forEach(prod => {
            subtotalGeneral += prod.totalLinea;
        });

        const ivaGeneral = subtotalGeneral * 0.15;
        const totalPagar = subtotalGeneral + ivaGeneral;

        return {
            subtotal: subtotalGeneral.toFixed(2),
            iva: ivaGeneral.toFixed(2),
            total: totalPagar.toFixed(2)
        };
    }

    obtenerDetalles() {
        return this.repositorio.obtenerTodos();
    }
}