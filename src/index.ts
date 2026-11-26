import express from "express"
import { connectMongo } from "./config/database.js"
import type { clienteT, cuentaT, movimientoT } from "./models/models.js"
import { configCollection as configClientesCollection } from "./controllers/clientes.controllers.js"
import {
    configCollection as configCuentasCollection,
    configMongoClient,
    configMovimientosCollection
} from "./controllers/cuentas.controllers.js"
import clientesRoutes from "./routes/clientes.routes.js"
import cuentasRoutes from "./routes/cuentas.routes.js"
import transferenciasRoutes from "./routes/transferencias.routes.js"

const app = express()
app.use((req, res, next) => {
    express.json()(req, res, (error) => {
        if (error) {
            res.status(400).json({ error: "El cuerpo de la petición no es un JSON válido" })
            return
        }
        next()
    })
})


app.use((req, res, next) => {
    if (["POST", "PATCH"].includes(req.method) &&
        (req.body === null || typeof req.body !== "object" || Array.isArray(req.body))) {
        res.status(400).json({ error: "El cuerpo de la petición debe ser un objeto JSON" })
        return
    }
    next()
})

const startServer = async () => {
    try {
        const database = await connectMongo()
        const clientes = database.collection<clienteT>("clientes")
        const cuentas = database.collection<cuentaT>("cuentas")
        const movimientos = database.collection<movimientoT>("movimientos")

        configClientesCollection(clientes)
        configCuentasCollection(cuentas)
        configMovimientosCollection(movimientos)
        configMongoClient(database.client)

        app.use("/clientes", clientesRoutes)
        app.use("/cuentas", cuentasRoutes)
        app.use("/transferencias", transferenciasRoutes)

        const port = Number(process.env.PORT ?? 3000)
        app.listen(port, () => {
            console.log(`API funcionando en el puerto ${port}`)
        })
    } catch (error) {
        console.error("No se ha podido iniciar el servidor:", error)
    }
}

void startServer()
