import { json, Router } from "express";
import { getAllUsers, getOneUsers, createUsers, updateUser, deleteUsers, getUserByEmail} from "../models/users.model.js";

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
        const user = await getOneUsers(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error obteniendo usuario" });
    }
});

/*
curl --header "Content-Type: application/json" \
    --request POST \
    --data '{"name":"max", "country":"argentina", "birth_date":"2005-11-05", "email":"max@gmail", "password":"123"}' \
    http://localhost:3000/users
*/

router.post("/", async (req, res) => {
    try {
        const { name, country, birth_date, email, password } = req.body;

        if(!name || !country || !birth_date || !email || !password){
            return res.status(400).json({ error: "Faltan campos obligatorios"});
        }

        if (password.length < 6) {
            return res.status(400).json({ error: "La contraseña debe tener al menos 6 caracteres" });
        }

        const birth = new Date(birth_date);
        const today = new Date();

        if (birth > today) {
            return res.status(400).json({ error: "La fecha de nacimiento no puede ser en el futuro."});
        }

        let age = today.getFullYear() - birth.getFullYear();
        const month = today.getMonth() - birth.getMonth();

        if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
            age--;
        }

        if (age < 13) {
            return res.status(400).json({ error: "Debes tener al menos 13 años para registrarte" });
        }

        const userExists = await getUserByEmail(email);
        
        if (userExists) {
            return res.status(409).json({ error: "El correo electrónico ya está registrado" }); // 409 = Conflict
        }

        const newUsers = await createUsers(
            name,
            country,
            birth_date,
            email,
            password
        );
        res.status(201).json(newUsers);
    } catch (error){
        console.log(error);
        res.status(500).json({ error: "Error creando usuario" });
    }
});

/*
curl --header "Content-Type: application/json" \   
--request PUT \
--data '{"name":"Max Corregido", "country":"Argentina", "birth_date":"2005-10-10", "email":"max@nuevo.com", "password":"789"}' \  
http://localhost:3000/users/5 */
router.put("/:id", async (req, res) => {
    try{
        const { name, country, birth_date, email, password, role } = req.body;

        if(!name || !country || !birth_date || !email || !password){
            return res.status(400).json({ error: "Faltan campos obligatorios"});
        }

        if (password.length < 6) {
            return res.status(400).json({ error: "La contraseña debe tener al menos 6 caracteres" });
        }

        const birth = new Date(birth_date);
        const today = new Date();

        if (birth > today) {
            return res.status(400).json({ error: "La fecha de nacimiento no puede ser en el futuro."});
        }

        let age = today.getFullYear() - birth.getFullYear();
        const month = today.getMonth() - birth.getMonth();

        if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
            age--;
        }

        if (age < 13) {
            return res.status(400).json({ error: "Debes tener al menos 13 años para registrarte" });
        }

        const userExists = await getUserByEmail(email);
        
        if (userExists && userExists.id != req.params.id) {
            return res.status(409).json({ error: "El correo electrónico ya está registrado" }); // 409 = Conflict
        }

        const user = await updateUser(
            req.params.id, 
            name, 
            country, 
            birth_date, 
            email, 
            password, 
            role);

        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        res.json(user);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: "Error actualizando usuario" });
    }
});

/*
curl --header "Content-Type: application/json" \
    --request DELETE \
    http://localhost:3000/users/:id
*/

router.delete("/:id", async(req, res) =>{
    try{
        const user = await deleteUsers(req.params.id);
        if(!user){
            return res.status(404).json({ error: "no se puedo eliminar el personaje id: " + req.params.id});
        }
        res.sendStatus(204);
    } catch(error){
        console.log(error);
        res.status(500).json({ error: "Error eliminando usuario" });      
    }
});

export default router;