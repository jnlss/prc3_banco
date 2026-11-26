import { Router } from "express"
import { transferir } from "../controllers/cuentas.controllers.js"

const router = Router()

router.post("/", transferir)

export default router
