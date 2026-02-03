import { Router } from "express";
import { pool } from "../db.js";
import {
  getAllCases,
  getCaseById,
  getCasesByLevelId,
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

router.get("/:id", async (req, res) => {
   try {
       const result = await getCaseById(req.params.id);
       res.json(result.rows[0]);
   } catch (err) {
       console.error(err);
       res.status(500).json({ error: "DB error" });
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
