
    class Producto{
      constructor(id, categoria, nombre, precio, emoji){
          this.id = id;
          this.categoria = categoria;
          this.nombre = nombre;
          this.precio = precio;
          this.emoji = emoji;
      }
    }

    const productos = [
      new Producto(1, "Tecnología", "Laptop", 800.49, "💻"),
        new Producto(2, "Tecnología", "Smartphone", 650.00, "📱"),
        new Producto(3, "Tecnología", "Tablet", 420.75, "📲"),
        new Producto(4, "Tecnología", "Audífonos Bluetooth", 85.99, "🎧"),

        // Software
        new Producto(5, "Software", "Sistemas contables", 120.50, "🧃"),
        new Producto(6, "Software", "ERP", 230.00, "🍽️"),
        new Producto(7, "Software", "Sitemas de facturación", 310.40, "🧹"),
        new Producto(8, "Software", "Sistemas de gestión", 95.90, "☕"),

        // Servicios
        new Producto(9, "Servicios", "Servicio de Mantenimiento", 35.00, "⚽"),
        new Producto(10, "Servicios", "Alquiler servidores", 480.00, "🚲"),
        new Producto(11, "Servicios", "Automatización de procesos", 60.75, "🏋️"),
        new Producto(12, "Servicios", "Implementación de infraestructura", 110.20, "👟"),

      // Puedes agregar más
    ];

    const catalogo = document.getElementById("catalogo-tabla");
    const carrito = document.getElementById("lista-carrito");
    const totalPrecio = document.getElementById("total-precio");
    const inputBuscar = document.getElementById("input-buscar");

    let productosCarrito = [];

    // Renderizar tabla
    function renderizarTabla(lista) {
      catalogo.innerHTML = "";
      lista.forEach(producto => {
        const tr = document.createElement("tr");
        tr.className = "bg-white border-b hover:bg-gray-50";
        tr.innerHTML = `
          <td class="w-4 p-4">
            <input type="checkbox" onclick="agregarFavorito(${producto.id})" class="w-4 h-4 border-gray-300 rounded">
          </td>
          <td class="px-6 py-4 font-medium">${producto.nombre}</td>
          <td class="px-6 py-4">${producto.categoria}</td>
          <td class="px-6 py-4">$${producto.precio.toFixed(2)}</td>
          <td class="px-6 py-4 text-lg">${producto.emoji}</td>
          <td class="px-6 py-4">
            <button onclick="agregarAlCarrito(${producto.id})" class="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">Agregar</button>
          </td>
        `;
        catalogo.appendChild(tr);
      });
    }

    // Agregar al carrito
    function agregarAlCarrito(id) {
      const prod = productos.find(p => p.id === id);
      productosCarrito.push(prod);
      actualizarCarrito();
    }

    function agregarFavorito(id){
      const prod = productos.find(p => p.id === id);
      alert(`Producto favorito: ${prod.nombre} ${prod.emoji}`);
    }

    function actualizarCarrito() {
      carrito.innerHTML = "";
      let total = 0;
      productosCarrito.forEach((p, i) => {
        total += p.precio;
        const li = document.createElement("li");
        li.className = "flex justify-between items-center bg-gray-50 p-2 rounded";
        li.innerHTML = `
          <span>${p.nombre} ${p.emoji}</span>
          <span>$${p.precio.toFixed(2)}</span>
        `;
        carrito.appendChild(li);
      });
      totalPrecio.textContent = `$${total.toFixed(2)}`;
    }

    function vaciarCarrito() {
      productosCarrito = [];
      actualizarCarrito();
    }

    // Buscar productos
    inputBuscar.addEventListener("input", e => {
      const texto = e.target.value.toLowerCase();
      const filtrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(texto) ||
        p.categoria.toLowerCase().includes(texto)
      );
      renderizarTabla(filtrados);
    });

    renderizarTabla(productos);