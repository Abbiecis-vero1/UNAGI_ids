import { Router } from "express";
import { verifyCode } from "../models/gameCode.model.js";

const router = Router();

router.post("/verify", async (req, res) => {
    try {
        const { caseId, inputCode } = req.body;

        if (!caseId || !inputCode) {
            return res.status(400).json({ error: "Faltan datos (caseId o inputCode)" });
        }
        
        const result = await verifyCode(caseId, inputCode);

    
        if (result.success) {
            res.json({ 
                success: true, 
                message: "¡Código correcto!",
                clue: result.clue 
            });
        } else {
            res.status(200).json({ success: false, message: "Código incorrecto" });
        }
    } catch (error) {
        console.error("Error en la ruta /verify:", error);
        res.status(500).json({ error: "Error verificando el código" });
    }
});

export default router;