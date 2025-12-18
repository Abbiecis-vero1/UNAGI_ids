import express from "express";
import cors from "cors";
import usersRoutes from "./routes/users.js";
import casesRouter from "./routes/cases.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/users", usersRoutes);
app.use("/cases", casesRouter);

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});