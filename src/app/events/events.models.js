import { DataTypes } from 'sequelize'
import { sequelize } from '../../db.js'
import { Usuario } from '../users/user.models.js'

export const Eventos = sequelize.define(
  'eventos',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombreEvento: {
      type: DataTypes.STRING
    },
    fecha: {
      type: DataTypes.DATE
    },

  }

)
Eventos.belongsTo(Usuario, {
  foreignKey: 'creadoPor',
  targetId: 'id',
  require: true
})