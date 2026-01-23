import express from "express";
import cors from "cors";
import { pool } from "./db.js";
import levelsRouter from "./routes/levels.js";

const app = express();
app.use(cors()); 
app.use(express.json());
app.use("/api/levels", levelsRouter);


app.get("/users", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows);
    } catch (error) {
   console.error("ERROR REAL /api/levels:", error);
   res.status(500).json({ 
      error: "Error al obtener niveles",
      detail: error.message 
   });
}

});

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});