// Bootstraps the initial Owner account (only one Owner can exist).
// Usage: npm run create:owner -- --name "Owner Name" --email "owner@example.com" --password "strong-password"
import bcrypt from 'bcrypt';
import db from '../src/models/index.js';
import env from '../src/config/env.js';
import { HttpError } from '../src/utils/httpError.js';
import { validateName, validatePassword, normalizeEmail, isValidEmail } from '../src/utils/validators.js';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const part = argv[i];
    if (!part.startsWith('--')) continue;
    const eqIndex = part.indexOf('=');
    if (eqIndex !== -1) {
      args[part.slice(2, eqIndex)] = part.slice(eqIndex + 1);
    } else {
      args[part.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  try {
    const name = validateName(args.name);
    if (!isValidEmail(args.email)) {
      throw new HttpError(400, 'A valid --email is required');
    }
    const email = normalizeEmail(args.email);
    const password = validatePassword(args.password);

    await db.sequelize.authenticate();

    const existingOwner = await db.User.findOne({ where: { role: 'OWNER' } });
    if (existingOwner) {
      throw new HttpError(409, 'An Owner already exists. Only one Owner is allowed.');
    }

    const passwordHash = await bcrypt.hash(password, env.bcrypt.saltRounds);
    const owner = await db.User.create({
      name,
      email,
      password: passwordHash,
      role: 'OWNER',
      isActive: true,
    });

    console.log(`Owner created successfully: ${owner.email} (${owner.id})`);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      console.error('Failed: an Owner or user with this email already exists.');
    } else {
      console.error(`Failed: ${error.message}`);
    }
    process.exitCode = 1;
  } finally {
    await db.sequelize.close();
  }
}

main();
