import { Sequelize } from 'sequelize';
import dbConfig from '../config/database.cjs';

const nodeEnv = process.env.NODE_ENV || 'development';
const config = dbConfig[nodeEnv] || dbConfig.development;

const { url, ...options } = config;

export const sequelize = url ? new Sequelize(url, options) : new Sequelize(options);

export default sequelize;
