import { json, Router } from "express";
import { getAllSuspects, getOneSuspect, createSuspect, updateSuspect, deleteSuspect} from "../models/suspects.models.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const suspect = await getAllSuspects();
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

router.post("/", async (req, res) => {
    try {
        if(!req.body.name_suspect || !req.body.relacion || !req.body.motivo || !req.body.evidencia){
            return res.status(400).json({ error: "Campos vacíos"});
        }
        const newSuspect = await createSuspect(
            req.body.name_suspect,
            req.body.relacion,
            req.body.motivo,
            req.body.evidencia
        );
        res.json(newSuspect);
    } catch (error){
        console.log(error);
        res.status(500).json({ error: "Error creando sospechoso" });
    }
});

/*
curl --header "Content-Type: application/json"     
  --request PUT     
  --data '{"name_suspect":"Lucia","relacion":"amiga","motivo":"pelea","evidencia":"huellas"}' \
  http://localhost:3000/suspects/2
*/

router.put("/:id", async (req, res) => {
    try{
        const suspect = await updateSuspect(req.params.id, req.body.name_suspect, req.body.relacion, req.body.motivo, req.body.evidencia);
        if (!suspect) {
            return res.status(404).json({ message: "Sospechoso no encontrado" });
        }
        res.json(suspect);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: "Error actualizando sospechoso" });
    }
});


router.delete("/:id", async(req, res) =>{
    try{
        const suspect = await deleteSuspect(req.params.id);
        if(!suspect){
            return res.status(404).json({ error: "no se puedo eliminar el sospechoso id: " + req.params.id});
        }
        res.json({ message: "Sospechoso eliminado", id: suspect });
    } catch(error){
        console.log(error);
        res.status(500).json({ error: "Error eliminando sospechoso" });      
    }
})
export default router;