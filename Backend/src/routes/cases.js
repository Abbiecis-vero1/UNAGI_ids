import { Router } from "express";
import {
  getAllCases,
  getCaseById,
  deleteCaseById,
  updateCaseById
} from "../models/cases.models.js";

const router = Router();

const app = express();
app.use(express.json());
app.use(cors());

//get all
router.get("/", async (req, res) => {
   try {
       const result = await getAllCases;
       res.json(result.rows);
   } catch (err) {
       console.error(err);
       res.status(500).json({ error: "DB error" });
   }
});

//get one 
router.get("/:id", async (req, res) => {
   try {
       const result = await getCaseById(req.params.id);
       res.json(result.rows[0]);
   } catch (err) {
       console.error(err);
       res.status(500).json({ error: "DB error" });
   }
});

//insert 
router.post("/", async (req, res) => {
    try {
        const result = await creatCase(req.body);
         res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error:"DB ERROR" });
    }
});

//delete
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

//update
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
}});

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});

export default router; 
