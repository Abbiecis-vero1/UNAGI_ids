import express from "express";
import { levelModel } from "../models/levels.model.js";

const router = express.Router();

// Endpoint: GET /api/levels
router.get("/", async (req, res) => {
    try {
        const levels = await levelModel.findAll();
        res.json(levels);
    } catch (err) {
        res.status(500).json({ error: "Error al obtener niveles" });
    }
});

// Endpoint: GET /api/levels/:id
router.get("/:id", async (req, res) => {
    try {
        const level = await levelModel.findById(req.params.id);
        if (!level) return res.status(404).json({ message: "Nivel no encontrado" });
        res.json(level);
    } catch (err) {
        res.status(500).json({ error: "Error en la DB" });
    }
});

export default router;


