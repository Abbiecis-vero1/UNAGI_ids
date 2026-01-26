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

router.post("/case/:case_id", async (req, res) => {
    try {
        const { case_id } = req.params;
        const { name_suspect, relation, motive, evidence_text, is_culprit } = req.body;

        if(!case_id || !name_suspect || !relation || !motive || !evidence_text){
            return res.status(400).json({ error: "Faltan campos obligatorios"});
        }

        const newSuspect = await createSuspect(case_id, {
            name: name_suspect, 
            relation,
            motive,
            evidence_text,
            is_culprit
        });

        res.json(newSuspect);

    } catch (error){
        console.log(error);
        res.status(500).json({ error: "Error creando sospechoso" });
    }
});



// router.put("/:id", async (req, res) => {
//     try{
//         const { id } = req.params;
//         const { case_id, name_suspect, relation, motive, evidence_text, is_culprit } = req.body;

//         const suspect = await updateSuspect(id, case_id, name_suspect, relation, motive, evidence_text, is_culprit);
//         if (!suspect) {
//             return res.status(404).json({ message: "Sospechoso no encontrado" });
//         }
//         res.json(suspect);
//     } catch(error){
//         console.log(error);
//         res.status(500).json({ error: "Error actualizando sospechoso" });
//     }
// });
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

        // Llamar a la función de actualización
        const suspect = await updateSuspect(
            id, 
            parseInt(case_id) || 1,
            name.trim(),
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