import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./db.js";
import suspectsRoutes from "./routes/suspects.js";
import usersRoutes from "./routes/users.js";
import gameDragRoutes from "./routes/gameDrag.js"

console.log("--- TEST DE VARIABLES ---");
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD existe?:", process.env.DB_PASSWORD ? "Sí" : "No");
console.log("-------------------------");

const app = express();
app.use(express.json());
app.use(cors());


app.use("/users", usersRoutes);
app.use("/game-drag", gameDragRoutes);
app.use("/suspects", suspectsRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});