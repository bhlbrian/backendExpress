import { Usuario } from './user.models.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../../config.js';

const tokensDB = new Map()

export const getAllUsers = async(req, res) =>{
    try {
        const users = await Usuario.findAll()
        return res.status(200).json(users)
        
    } catch (error) {
        return res.status(500).json({ message: 'Error', error})
    }
}

export const createUsuario = async (req, res) => {
  try {
    const { password, ...values } = req.body
    const hashPassword = await bcrypt.hash(password, 10)
    const newUsuario = await Usuario.create({
      ...values,
      password: hashPassword
    })
    if (!!newUsuario) {
      delete newUsuario.dataValues.password
      return res.status(200).json(newUsuario)
    }
    return res.status(500).json({ message: 'No se pudo crear el Usuario' })
  } catch (error) {
    return res.status(500).json({ message: 'El username o el correo ya estan en uso' })
  }
}


export const userLogin = async (req, res) => {
  try {
    const { username, password } = req.body
    let user = await Usuario.findOne({ where: { username }})
    let isMatch = false
    if (user != null) {
      isMatch = await bcrypt.compare(password, user.password)
    }

    if (user != null && isMatch) {
      let tokeng = jwt.sign(
        {
          id: user.id,
          username: user.name
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      )
      tokensDB.set(tokeng, true)
      user.set({
        token: tokeng
      })
      await user.save()
      delete user.dataValues.password
      return res.status(200).json({
        message: 'Usuario Logueado Correctamente',
        user
      })
    } else res.status(500).json({ message: 'no se encontro el usuario' })

  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}