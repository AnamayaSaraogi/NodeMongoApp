
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose.connect(
    process.env.MONGO_URI || "mongodb://localhost:27017/nodemongo"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("MongoDB Error:", err.message));

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    }
});

const Item = mongoose.model("Item", itemSchema);

app.get("/", (req, res) => {
    res.send(`
        <h1>NodeMongoApp</h1>
        <p>Node.js application is running successfully!</p>
        <p>MongoDB integration is configured.</p>
    `);
});

app.get("/items", async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Healthy",
        application: "NodeMongoApp"
    });
});

app.post("/items", async (req, res) => {
    try {
        const item = new Item({ name: req.body.name });
        await item.save();
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
