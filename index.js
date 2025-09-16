import {app, setSocketServer} from "./src/app.js";
import { Server } from "socket.io";
import ProductManager from "./src/managers/ProductManager.js";

const PORT = 8080;


const httpServer = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

const io=new Server(httpServer);
setSocketServer(io);

const productManager = new ProductManager("./src/data/products.json");

io.on("connection", async (socket) => {
  console.log("🟢 Cliente conectado");

  const products = await productManager.getProducts();
  socket.emit("updateProducts", products);

  socket.on("addProduct", async (product) => {
    await productManager.addProduct(product);
    const updated = await productManager.getProducts();
    io.emit("updateProducts", updated);
  });

  socket.on("deleteProduct", async (id) => {
    await productManager.deleteProduct(id);
    const updated = await productManager.getProducts();
    io.emit("updateProducts", updated);
  });
});