📦 Backend API - Products & Carts

Este proyecto es una API de gestión de productos y carritos desarrollada con Node.js, Express, Handlebars y Socket.IO.
Permite manejar productos y carritos de compra con persistencia en archivos JSON, y además cuenta con una vista en tiempo real donde los productos se actualizan automáticamente gracias a WebSockets.

🚀 Características

Gestión de productos con las operaciones CRUD (crear, leer, actualizar, eliminar).

Gestión de carritos con productos asociados.

Persistencia en archivos locales (products.json y carts.json).

Motor de plantillas Handlebars para renderizado de vistas.

Actualización en tiempo real de la lista de productos usando Socket.IO.

Separación de rutas con Express Router.

⚙️ Instalación y Uso

Clonar el repositorio:

git clone https://github.com/tu-usuario/nombre-del-repo.git
cd nombre-del-repo


Instalar dependencias:

npm install


Iniciar el servidor:

npm run dev


El servidor escuchará en http://localhost:8080

📌 Endpoints
🔹 Productos /api/products

GET / → Lista todos los productos.

GET /:pid → Obtiene un producto por ID.

POST / → Agrega un nuevo producto.

PUT /:pid → Actualiza un producto existente.

DELETE /:pid → Elimina un producto por ID.

🔹 Carritos /api/carts

POST / → Crea un nuevo carrito.

GET /:cid → Obtiene los productos de un carrito.

POST /:cid/product/:pid → Agrega un producto al carrito.

🖼️ Vistas con Handlebars

/home → Muestra todos los productos cargados en la base.

/realtimeproducts → Muestra la lista de productos en tiempo real con formularios para agregar y eliminar productos vía WebSockets.

🔧 Tecnologías Utilizadas

Node.js

Express

Handlebars

Socket.IO

✨ Autor

  Desarrollado por Soledad Rios 💻

📌 Curso: Programación Backend I - Desarrollo Avanzado de Backend
