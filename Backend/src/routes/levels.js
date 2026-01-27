import express from "express";
import { levelModel } from "../models/levels.model.js";

const router = express.Router();

// Endpoint: GET /api/levels
router.get("/", async (req, res) => {
    try {
        const levels = await levelModel.findAll();
        res.json(levels);
    }  catch (error) {
  console.error("ERROR REAL /api/levels:", error);
  res.status(500).json({
    error: "Error al obtener niveles",
    detail: error.message,
    stack: error.stack
  });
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
// POST (Crear)
router.post("/", async (req, res) => {
    try {
        const newLevel = await levelModel.create(req.body);
        res.status(201).json(newLevel);
    } catch (err) {
        console.error("Error detallado al crear nivel:", err);
        res.status(500).json({ error: "Error al crear nivel" });
    }
});

// PUT (Actualizar)
router.put("/:id", async (req, res) => {
    try {
        const updated = await levelModel.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: "No existe ese nivel" });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ 
            error: "Error al actualizar",
            details: err.message        
        });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await levelModel.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Nivel no encontrado" });
        res.json({ message: "Nivel eliminado correctamente" });
    } catch (err) {
        res.status(500).json({ error: "Error al borrar" });
    }
});

export default router;


