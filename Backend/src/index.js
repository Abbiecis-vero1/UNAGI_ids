import express from "express";
import cors from "cors";
import { pool } from "./db.js";
import usersRoutes from "./routes/users.js";
const app = express();
app.use(express.json());
app.use(cors());

app.use("/users", usersRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});