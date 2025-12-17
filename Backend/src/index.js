import express from "express";
import cors from "cors";
import casesRouter from "./routes/cases.js";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando" });
});

app.use("/cases", casesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});