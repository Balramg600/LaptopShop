import express from "express";
import { getProducts, getProductById, getAllOptions } from "../controllers/productsController";

const router = express.Router();





router.get("/products/:page", getProducts);
router.get("/product/:id", getProductById);
router.get("/options", getAllOptions);

export default router;