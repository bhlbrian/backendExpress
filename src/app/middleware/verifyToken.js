import { JWT_SECRET } from "../../config.js"
import jwt from 'jsonwebtoken'

function verificarToken(req, res, next) {
  try {
    const tokenb = req.headers.authorization
    if (!tokenb) {
      return res.status(500).json({ message: 'No se proporciono un Token' })
    }
    const token = tokenb.split(' ')
    if (token[0] === 'Bearer') {
      if (!token[1]) {
        return res.status(500).json({ message: 'Acceso no autorizado' })
      }
      jwt.verify(token[1], JWT_SECRET, (err, decoded) => {
        if (err) {
          return res.status(500).json({ message: 'token no valido' })
        }
        req.user = decoded
        next()
      })
    } else {
        return res.status(500).json({message: 'Token no valido'})
    }
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export default verificarToken