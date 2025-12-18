import express from "express";
import cors from "cors";
import { pool } from "./db.js";
import levelsRouter from "./routes/levels.js";
import cors from 'cors';


const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/levels", levelsRouter);
app.use(cors()); 

app.get("/users", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "DB error" });
    }
});

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});