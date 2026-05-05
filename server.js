const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let categories = [];
let id = 1;

// CREATE
app.post("/categories", (req, res) => {
    const { name, type } = req.body;

    if (!name || !type) {
        return res.status(400).json({ message: "All fields required" });
    }

    const newCategory = {
        id: id++,
        name,
        type
    };

    categories.push(newCategory);
    res.json({ message: "Category added successfully", data: newCategory });
});

// READ
app.get("/categories", (req, res) => {
    res.json(categories);
});

// UPDATE
app.put("/categories/:id", (req, res) => {
    const categoryId = parseInt(req.params.id);
    const { name, type } = req.body;

    categories = categories.map(cat =>
        cat.id === categoryId ? { ...cat, name, type } : cat
    );

    res.json({ message: "Category updated successfully" });
});

// DELETE
app.delete("/categories/:id", (req, res) => {
    const categoryId = parseInt(req.params.id);

    categories = categories.filter(cat => cat.id !== categoryId);

    res.json({ message: "Category deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});