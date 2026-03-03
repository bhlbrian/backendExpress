import express from 'express'
import http from 'http'
import cors from 'cors'
import { sequelize } from './src/db.js'

import examenRoutes from './src/routes/examen.routes.js'
import usuarioRoutes from './src/routes/users.routes.js'
import eventsRoutes from './src/routes/events.routes.js'

const app = express()
app.use(cors(
  {
  origin: 'http://localhost:4200',
  credentials: true
}
))
app.use(express.json())

const PORT = 4000

const server = http.createServer(app)

app.use(examenRoutes)
app.use(usuarioRoutes)
app.use(eventsRoutes)

async function main() {
  await sequelize.sync({ alter: true }) 
  server.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`)
})
}

main()