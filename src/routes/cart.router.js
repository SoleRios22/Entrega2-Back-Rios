
import { Router } from "express";
const router = Router();

import CartManager from "../managers/CartManager.js";

const carritos = new CartManager("./src/data/carts.json");

router.get("/:cid", async (req, res) => {
    try {
        const cart= await carritos.getCartById(parseInt(req.params.cid));
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener carrito" });
    }
});

router.post("/", async (req, res) => {
    try {
        const newCart = await carritos.createCart();
        res.status(201).json({ message: "Carrito agregado", cart: newCart });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar carrito" });
    }
});

router.post("/:cid/product/:pid", async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await carritos.getCartsById(parseInt(cid));
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }
        const product = await productos.getProductById(parseInt(pid));
        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        await carritos.addProductToCart(cart.id, product.id);
        res.status(201).json({ message: "Producto agregado al carrito", cart });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar producto al carrito" });
    }
});

export default router;
