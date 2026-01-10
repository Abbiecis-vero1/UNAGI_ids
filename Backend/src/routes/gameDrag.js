import { json, Router } from "express";
import { getDragItemsByCaseId, createDragItem, deleteDragItem} from "../models/gameDrag.model.js";

const router = Router();

router.get("/case/:caseId", async (req, res) => {
    try {
        const { caseId } = req.params;
        const item = await getDragItemsByCaseId(caseId);
        if (!item) {
            return res.status(404).json({ message: "item no encontrado" });
        }
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo item" });
    }
});

router.post("/", async (req, res) => {
    try {
        if(!req.body.case_id || !req.body.description || !req.body.correct_category){
            return res.status(400).json({ error: "campos vacios"});
        }
        const newItem = await createDragItem(
            req.body.case_id,
            req.body.description,
            req.body.correct_category
        );
        res.json(newItem);
    } catch (error){
        console.log(error);
        res.status(500).json({ error: "Error creando item" });
    }
});

router.delete("/:id", async(req, res) =>{
    try{
        const item = await deleteDragItem(req.params.id);
        if(!item){
            return res.status(404).json({ error: "no se puedo eliminar el item id: " + req.params.id});
        }
        res.sendStatus(200).json({ message: "Item eliminado correctamente"});
    } catch(error){
        console.log(error);
        res.status(500).json({ error: "Error eliminando item" });      
    }
});

export default router;