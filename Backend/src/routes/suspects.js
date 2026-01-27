// suspects.js - Rutas corregidas
import { json, Router } from "express";
import { getAllSuspectsByCase, getOneSuspect, createSuspect, updateSuspect, deleteSuspect} from "../models/suspects.models.js";

const router = Router();


router.get("/case/:case_id", async (req, res) => {
    try {
        const suspect = await getAllSuspectsByCase(req.params.case_id);
        res.json(suspect);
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

router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT id, name FROM cases ORDER BY id");
        res.json(result.rows);
    } catch (error) {
        console.error("Error obteniendo casos:", error);
        res.status(500).json({ error: "Error obteniendo casos" });
    }
});

// POST - Crear sospechoso (CORREGIDO)
router.post("/", async (req, res) => {
    try {
        // OJO: El frontend manda "name" pero en DB es "name_suspect"
        const { case_id, name, relation, motive, evidence_text, is_culprit } = req.body;
        
        console.log("📥 POST /suspects - Datos recibidos:", req.body);
        
        // Validaciones
        if (!name || name.trim() === '') {
            return res.status(400).json({ 
                error: "Nombre requerido",
                message: "El nombre del sospechoso es obligatorio" 
            });
        }
        
        if (!case_id) {
            return res.status(400).json({ 
                error: "Case ID requerido",
                message: "El case_id es obligatorio" 
            });
        }
        
        // IMPORTANTE: Pasar "name" como "name_suspect" a la función
        const newSuspect = await createSuspect(
            parseInt(case_id) || 1,
            name.trim(),        // Este es name_suspect en la DB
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

// PUT - Actualizar sospechoso (CORREGIDO)
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { case_id, name, relation, motive, evidence_text, is_culprit } = req.body;

        // Validar que el nombre no esté vacío
        if (!name || name.trim() === '') {
            return res.status(400).json({ 
                error: "Nombre requerido",
                message: "El nombre del sospechoso es obligatorio" 
            });
        }

        // IMPORTANTE: Pasar "name" como "name_suspect" a la función
        const suspect = await updateSuspect(
            id, 
            parseInt(case_id) || 1,
            name.trim(),        // Este es name_suspect en la DB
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