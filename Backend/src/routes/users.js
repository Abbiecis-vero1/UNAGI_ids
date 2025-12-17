import { json, Router } from "express";
import { getAllUsers, getOneUsers} from "../models/usuario.model.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo usuarios" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const users = await getOneUsers(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo usuario" });
    }
});

export default router;