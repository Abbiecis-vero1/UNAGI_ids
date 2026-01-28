import { json, Router } from "express";
import { getAllUsers, getOneUsers, createUsers, updateUser, deleteUsers} from "../models/users.model.js";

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
        if(!req.body.name || !req.body.email || !req.body.password){
            return res.status(400).json({ error: "campos vacios"});
        }
        const newUsers = await createUsers(
            req.body.name,
            req.body.country,
            req.body.birth_date,
            req.body.email,
            req.body.password
        );
        res.json(newUsers);
    } catch (error){
        console.log(error);
        res.status(500).json({ error: "Error creando usuario" });
    }
});

/*
curl --header "Content-Type: application/json"     
--request PUT     
--data '{"name":"Max Corregido", "email":"max@nuevo.com", "password":"789"}'     
http://localhost:3000/users/67 */
router.put("/:id", async (req, res) => {
    try{
        const user = await updateUser(
            req.params.id, 
            req.body.name, 
            req.body.country, 
            req.body.birth_date, 
            req.body.email, 
            req.body.password, 
            req.body.role);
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