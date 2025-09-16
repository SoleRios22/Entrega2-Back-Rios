import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager("./src/data/products.json");

// Vista home (productos estáticos cargados con HTTP)
router.get("/", async (req, res) => {
  const products = await productManager.getProducts();
  res.render("home", { products });
});

// Vista realtime con WebSockets
router.get("/realtimeproducts", async (req, res) => {
  res.render("realTimeProducts");
});

export default router;
