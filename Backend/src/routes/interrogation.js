import { Router } from "express";
import Interrogation from "../models/interrogation.model.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const results = await Interrogation.getByCaseId(null); 
        
        const response = results.map(item => ({
            id: item.id,
            suspect_id: item.suspect_id,
            suspect: item.suspect_name,
            statement: item.statement_text,
            options: [
                item.correct_contradiction,
                item.wrong_option_1,
                item.wrong_option_2
            ],
            answer: item.correct_contradiction
        }));

        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo todos los interrogatorios" });
    }
});

router.get("/case/:caseId", async (req, res) => {
    try {
        const { caseId } = req.params;

        const results = await Interrogation.getByCaseId(caseId);
        
        if (!results || results.length === 0) {
            return res.json([]);
        }

        const response = results.map(item => ({
            id: item.id,
            suspect_id: item.suspect_id,
            suspect: item.suspect_name,
            statement: item.statement_text,
            options: [
                item.correct_contradiction,
                item.wrong_option_1,
                item.wrong_option_2
            ],
            answer: item.correct_contradiction
        }));

        res.json(response);
    } catch (error) {
        res.status(500).json({ error: "Error obteniendo interrogatorio" });
    }
});


router.post("/", async (req, res) => {
    try {
        const nuevo = await Interrogation.create(req.body);
        res.status(201).json(nuevo);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error creando interrogatorio" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updated = await Interrogation.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: "No se encontró el registro" });
        res.json({ message: "Actualizado con éxito", data: updated });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
});

router.delete("/:id", async (req, res) => {
    try {        
        const deleted = await Interrogation.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "No se encontró el registro" });
        res.json({ message: "Interrogación eliminada correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
});

export default router;