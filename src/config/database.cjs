// CommonJS on purpose: sequelize-cli loads this file with require().
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '..', '..', '.env'), quiet: true });

function parseBoolean(value, fallback) {
  if (value === undefined || value === '') return fallback;
  return String(value).toLowerCase() !== 'false';
}

function buildConfig(nodeEnv) {
  const useSsl = parseBoolean(process.env.DATABASE_SSL, true);

  const base = {
    dialect: 'postgres',
    logging: nodeEnv === 'development' ? (msg) => console.log(`[sql] ${msg}`) : false,
    dialectOptions: useSsl
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {},
    define: {
      underscored: true,
      timestamps: true,
    },
    pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
  };

  if (process.env.DATABASE_URL) {
    return {
      url: process.env.DATABASE_URL,
      ...base,
    };
  }

  return {
    username: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || '',
    host: process.env.DB_HOST || '',
    port: Number(process.env.DB_PORT) || 5432,
    ...base,
  };
}

module.exports = {
  development: buildConfig('development'),
  test: buildConfig('test'),
  production: buildConfig('production'),
};
