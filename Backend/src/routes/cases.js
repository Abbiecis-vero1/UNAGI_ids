import { Router } from "express";
import {
  getAllCases,
  getCaseById,
  getCasesByLevelId,
  getOneCaseByLevel,
  createCase,
  deleteCaseById,
  updateCaseById
} from "../models/cases.models.js";

const router = Router();

router.get("/", async (req, res) => {
   try {
    const { level_id } = req.query;
    let result;

    if (level_id) {
      result = await getCasesByLevelId(level_id);
    } else {
      result = await getAllCases();
    }

    res.json(result.rows);

   } catch (err) {
       console.error(err);
       res.status(500).json({ error: "DB error" });
   }
});

router.get("/level/:levelId", async (req, res) => {
    try {
        const result = await getCasesByLevelId(req.params.levelId);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ 
                error: "Caso no encontrado",
                message: "No hay caso configurado para este nivel" 
            });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error de base de datos" });
    }
});

router.get("/:id", async (req, res) => {
   try {
       const result = await getCaseById(req.params.id);
       res.json(result.rows[0]);
   } catch (err) {
       console.error(err);
       res.status(500).json({ error: "DB error" });
   }
});
           
router.get("/level/:levelId", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM cases WHERE level_id = $1 LIMIT 1",
            [req.params.levelId]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ 
                error: "Caso no encontrado",
                message: "No hay caso configurado para este nivel" 
            });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error de base de datos" });
    }
});

router.post("/", async (req, res) => {
    try {
        const result = await createCase(req.body);
         res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error:"DB ERROR" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
    const result = await deleteCaseById(req.params.id);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Caso no encontrado" });
    }
    res.json({ message: `El caso ${req.params.id} fue borrado exitosamente` });
    }catch (err) {
        console.error(err);
        res.status(500).json({ error:"DB error" });
    }
});

router.put("/:id", async (req, res) => {
  try {
    const result = await updateCaseById(req.params.id, req.body);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Caso no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});

export default router; 
