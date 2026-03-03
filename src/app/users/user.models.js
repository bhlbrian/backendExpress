import { DataTypes } from 'sequelize'
import { sequelize } from '../../db.js'

export const Usuario = sequelize.define(
  'usuario',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING
    },
    apellido: {
      type: DataTypes.STRING
    },
    username: {
      type: DataTypes.STRING,
      unique: {
        args: true,
        msg: 'El username ya esta en uso'
      }
    },
    password: {
      type: DataTypes.STRING
    },
    correo: {
      type: DataTypes.STRING,
      unique: {
        args: true,
        msg: 'El correo ya esta en uso'
      }
    },
    estado: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    token: {
      type: DataTypes.STRING
    },

  }
)
