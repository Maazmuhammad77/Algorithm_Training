import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DataTypes, Sequelize } from 'sequelize';
import sequelize from '../db/sequelize.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = {};

// Load every model file in this folder (except this index).
// Each model file must default-export (sequelize, DataTypes) => Model.
const modelFiles = fs
  .readdirSync(__dirname)
  .filter((file) => file !== 'index.js' && file.endsWith('.js'))
  .sort();

for (const file of modelFiles) {
  const moduleUrl = pathToFileURL(path.join(__dirname, file)).href;
  const { default: defineModel } = await import(moduleUrl);
  if (typeof defineModel !== 'function') continue;

  const model = defineModel(sequelize, DataTypes);
  db[model.name] = model;
}

// Run associations declared by models (static associate method).
for (const model of Object.values(db)) {
  if (typeof model.associate === 'function') {
    model.associate(db);
  }
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
export { sequelize, Sequelize };
