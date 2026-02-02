import { Router } from "express";
import { getAllSuspects, getSuspectsByCase, getOneSuspect, createSuspect, updateSuspect, deleteSuspect } from "../models/suspects.models.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const suspects = await getAllSuspects();
        res.json(suspects);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo sospechosos" });
    }
});

router.get("/case/:case_id", async (req, res) => {
    try {
        const suspects = await getSuspectsByCase(req.params.case_id);
        res.json(suspects);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo sospechosos" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const suspect = await getOneSuspect(req.params.id);
        if (!suspect) {
            return res.status(404).json({ message: "Sospechoso no encontrado" });
        }
        res.json(suspect);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo sospechoso" });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name_suspect, relation, motive, evidence_text, is_culprit } = req.body;
        
        console.log("📥 POST /suspects - Datos recibidos:", req.body);
        
        if (!name_suspect || name_suspect.trim() === '') {
            return res.status(400).json({ 
                error: "Nombre requerido",
                message: "El nombre del sospechoso es obligatorio" 
            });
        }
        
        const newSuspect = await createSuspect(
            name_suspect.trim(),
            relation || null,
            motive || null,
            evidence_text || null,
            is_culprit === true || is_culprit === 'true' || is_culprit === 1
        );
        
        console.log("✅ Sospechoso creado:", newSuspect);
        res.status(201).json(newSuspect);
        
    } catch (error) {
        console.error("Error creando sospechoso:", error.message);
        res.status(500).json({ 
            error: "Error creando sospechoso",
            details: error.message 
        });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name_suspect, relation, motive, evidence_text, is_culprit } = req.body;

        if (!name_suspect || name_suspect.trim() === '') {
            return res.status(400).json({ 
                error: "Nombre requerido",
                message: "El nombre del sospechoso es obligatorio" 
            });
        }

        const suspect = await updateSuspect(
            id,
            name_suspect.trim(),
            relation || null,
            motive || null,
            evidence_text || null,
            is_culprit === true || is_culprit === 'true' || is_culprit === 1
        );

        if (!suspect) {
            return res.status(404).json({ 
                message: "Sospechoso no encontrado"
            });
        }

        res.json(suspect);
        
    } catch (error) {
        console.error("Error actualizando sospechoso:", error.message);
        res.status(500).json({ 
            error: "Error actualizando sospechoso",
            details: error.message 
        });
    }
});

router.delete("/:id", async (req, res) => {
    try{
        const { id } = req.params;
        console.log("Eliminando sospechoso id:", id);
        
        const result = await deleteSuspect(id);
        if(!result){
            return res.status(404).json({ 
                error: "No se pudo eliminar el sospechoso",
                id: id 
            });
        }
        
        console.log("Sospechoso eliminado id:", result);
        res.json({ 
            message: "Sospechoso eliminado correctamente", 
            id: result 
        });
    } catch(error){
        console.error("Error DELETE /:id:", error);
        res.status(500).json({ 
            error: "Error eliminando sospechoso",
            details: error.message 
        });      
    }
});

export default router;