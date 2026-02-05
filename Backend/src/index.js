import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./db.js";
import suspectsRoutes from "./routes/suspects.js";
import levelsRouter from "./routes/levels.js";
import usersRoutes from "./routes/users.js";
import casesRoutes from "./routes/cases.js";
import gameDragRoutes from "./routes/gameDrag.js"
import gameCodeRoutes from "./routes/gameCode.js";
import interrogationRoutes from "./routes/interrogation.js"; 

const app = express();

app.use(cors()); 
app.use(express.json());
app.use("/levels", levelsRouter);
app.use("/users", usersRoutes);
app.use("/cases", casesRoutes);
app.use("/game-drag", gameDragRoutes);
app.use("/interrogation", interrogationRoutes);
app.use("/suspects", suspectsRoutes);
app.use("/game-code", gameCodeRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});