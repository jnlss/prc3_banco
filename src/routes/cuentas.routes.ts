import { Router } from "express"
import { altaCuenta, cambiarEstadoCuenta, ingresar, listarCuentas, listarMovimientosCuenta, obtenerCuenta, retirar } from "../controllers/cuentas.controllers.js"

const router = Router()

router.post("/", altaCuenta)
router.get("/", listarCuentas)
router.get("/:id", obtenerCuenta)
router.get("/:id/movimientos", listarMovimientosCuenta)
router.post("/:id/ingresos", ingresar)
router.post("/:id/retiradas", retirar)
router.patch("/:id/estado", cambiarEstadoCuenta)

export default router