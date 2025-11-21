class ProductoRepositorio {
    constructor() {
        this.listaProductos = [];
    }

    guardar(producto) {
        this.listaProductos.push(producto);
    }

    obtenerTodos() {
        return this.listaProductos;
    }
}