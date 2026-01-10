import { json, Router } from "express";
import { getDragItemsByCaseId, createDragItem} from "../models/gameDrag.model.js";

const router = Router();

router.get("/case/:caseId", async (req, res) => {
    try {
        const { caseId } = req.params;
        const items = await getDragItemsByCaseId(caseId);
        if (!items) {
            return res.status(404).json({ message: "items no encontrado" });
        }
        res.json(items);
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

export default router;