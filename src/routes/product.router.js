
import { Router } from "express";

const router = Router();
import ProductManager from "../managers/ProductManager.js";

const productos = new ProductManager("./src/data/products.json");

let io;
export const setSocketServer = (socketServer) => {
  io = socketServer;
};

router.get("/", async (req, res) => {
    try {
        const allProducts = await productos.getProducts();
        res.json(allProducts);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener productos" });
    }
});

router.get("/:pid", async (req, res) => {
    try {
        const product = await productos.getProductById(parseInt(req.params.pid));
        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener producto" });
    }
});

router.post("/", async (req, res) => {
    try {
        const newProduct = req.body;
        await productos.addProduct(newProduct);
        if(io){
            const products = await productos.getProducts();
            io.emit("updateProducts", products);
        }
        res.status(201).json({ message: "Producto agregado", product: newProduct });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar producto" });
    }
});

router.put("/:pid", async (req, res) => {
    try {
        const updatedProduct = req.body;
        const product = await productos.updateProduct(parseInt(req.params.pid), updatedProduct);
        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json({ message: "Producto actualizado", product: updatedProduct });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar producto" });
    }
});

router.delete("/:pid", async (req, res) => {
    try {
        const deletedProduct = await productos.deleteProduct(parseInt(req.params.pid));
        if(io){
            const products = await productos.getProducts();
            io.emit("updateProducts", products);
        }
        if (!deletedProduct) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json({ message: "Producto eliminado", product: deletedProduct });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar producto" });
    }
});
export default router;
