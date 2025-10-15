import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { Product } from '../types/product.js';
import { readJsonFile } from "../utils/readJson";

const filePath = path.join(process.cwd(), "src", "data", "products.json");

const loadProducts = async (): Promise<Product[]> => {
    const readStream = fs.createReadStream(filePath, { encoding: 'utf-8' });
    let rawData = '';
    for await (const chunk of readStream) {
        rawData += chunk;
    }
    return JSON.parse(rawData) as Product[];
}

export const getProducts = async (req: Request, res: Response): Promise<void> => {
    try {
        console.log("Fetching products...");
        let products = await readJsonFile<Product[]>("src/data/products.json");
        const { brand, ram, hardDisk, rating, processor, page = 1, perPage = 6 } = req.query;

        if (ram) {
            const ramValues = (ram as string).split(",").map(v => v.trim());
            products = products.filter(p => ramValues.includes(p.ram));
        }

        if (brand) {
            const brandValues = (brand as string).split(",").map(v => v.toLowerCase().trim());
            products = products.filter(p => brandValues.includes(p.brand.toLowerCase()));
        }

        if (processor) {
            const processorValues = (processor as string).split(",").map(v => v.toLowerCase().trim());
            products = products.filter(p => processorValues.includes(p.processor.toLowerCase()));
        }

        if (rating) {
            const ratingValues = (rating as string).split(",").map(v => v.trim());
            products = products.filter(p => ratingValues.includes(p.rating));
        }

        if (hardDisk) {
            const hdValues = (hardDisk as string).split(",").map(v => v.trim());
            products = products.filter(p => hdValues.includes(p.hardDisk));
        }

        const total = products.length;
        const startIndex = (+page - 1) * (+perPage);
        const endIndex = startIndex + (+perPage);
        products = products.slice(startIndex, endIndex);

        res.status(200).json({
            success: true,
            count: total,
            data: products
        });
    }
    catch (error) {
        console.error("Error products:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getProductById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        let products = await readJsonFile<Product[]>("src/data/products.json");
        const product = products.find(p => p.id === +id);
        if (!product) {
            res.status(404).json({ success: false, message: "Product not found" });
            return;
        }
        res.status(200).json({ success: true, data: product });
    }
    catch(error){
        console.log(error)
        res.status(500).json({ success: false, message: "Server Error" });
    }
}