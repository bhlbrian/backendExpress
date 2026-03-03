import Sequelize from 'sequelize'
import {DB_NAME_LOCAL, DB_PASS_LOCAL, DB_DIALECT_LOCAL,DB_HOST_LOCAL,DB_PORT_LOCAL,DB_USER_LOCAL } from './config.js'

export const sequelize = new Sequelize(
  DB_NAME_LOCAL,
  DB_USER_LOCAL,
  DB_PASS_LOCAL,
  {
    host: DB_HOST_LOCAL,
    dialect: DB_DIALECT_LOCAL,
    timezone: '-04:00',
    port: DB_PORT_LOCAL || 3306,
  }
)
