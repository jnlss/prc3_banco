import { Router } from "express"
import { changeCliente, crearCliente, getClientes, getClientesWithId } from "../controllers/clientes.controllers.js"

const router = Router()

router.post("/", crearCliente)
router.get("/", getClientes)
router.get("/:id", getClientesWithId)
router.patch("/:id", changeCliente)

export default router
