const express = require("express");

const app = express();

app.use(express.json());

let products = [];

app.get("/", (req, res) => {
    res.send("Product API is running!");
});

let nextId = 1;

app.post("/products", (req, res) => {

    if (!req.body.name || typeof req.body.price !== "number" || req.body.price <= 0) {
        return res.status(400).json({
            message: "Valid product name and price are required"
        });
    }

    const newProduct = {
    ...req.body,
    id: nextId++
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});

app.get("/products", (req, res) => {
    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        message: "Invalid product ID"
    });
}

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid product ID"
        });
    }

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        price <= 0
    ) {
        return res.status(400).json({
            message: "Valid product name and price are required"
        });
    }

    product.name = name.trim();
    product.price = price;

    res.json(product);
});

app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        message: "Invalid product ID"
    });
}

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.json({
        message: "Product deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});