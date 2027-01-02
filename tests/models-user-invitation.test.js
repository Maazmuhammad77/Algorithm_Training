import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import db from '../src/models/index.js';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('User and Invitation models', () => {
  it('loads both models through the auto-loader', () => {
    expect(db.User).toBeDefined();
    expect(db.Invitation).toBeDefined();
  });

  it('User uses the Users table with camelCase columns', () => {
    expect(db.User.getTableName()).toBe('Users');
    expect(db.User.options.underscored).toBe(false);
    expect(db.User.options.freezeTableName).toBe(true);
  });

  it('User defines the documented attributes with constraints', () => {
    const a = db.User.rawAttributes;

    expect(a.id.primaryKey).toBe(true);
    expect(a.id.allowNull).toBe(false);
    expect(a.name.allowNull).toBe(false);
    expect(a.email.allowNull).toBe(false);
    expect(a.email.unique).toBe(true);
    expect(a.password.allowNull).toBe(false);
    expect(a.role.allowNull).toBe(false);
    expect(a.isActive.allowNull).toBe(false);
    expect(a.isActive.defaultValue).toBe(true);
    expect(a.createdAt).toBeDefined();
    expect(a.updatedAt).toBeDefined();
  });

  it('User role enum matches UserRole and never includes TEAM_LEAD', () => {
    const values = db.User.rawAttributes.role.values;

    expect(values).toEqual(['OWNER', 'ADMIN', 'MANAGER', 'TRAINEE']);
    expect(values).not.toContain('TEAM_LEAD');
  });

  it('Invitation uses the Invitations table with camelCase columns', () => {
    expect(db.Invitation.getTableName()).toBe('Invitations');
    expect(db.Invitation.options.underscored).toBe(false);
  });

  it('Invitation defines the documented attributes with constraints', () => {
    const a = db.Invitation.rawAttributes;

    expect(a.id.primaryKey).toBe(true);
    expect(a.email.allowNull).toBe(false);
    expect(a.role.allowNull).toBe(false);
    expect(a.invitedById.allowNull).toBe(false);
    expect(a.invitedById.references).toEqual({ model: 'Users', key: 'id' });
    expect(a.tokenHash.allowNull).toBe(false);
    expect(a.tokenHash.unique).toBe(true);
    expect(a.status.allowNull).toBe(false);
    expect(a.status.defaultValue).toBe('PENDING');
    expect(a.expiresAt.allowNull).toBe(false);
    expect(a.acceptedAt.allowNull).toBe(true);
  });

  it('Invitation enums match InvitationRole and InvitationStatus', () => {
    expect(db.Invitation.rawAttributes.role.values).toEqual(['ADMIN', 'MANAGER', 'TRAINEE']);
    expect(db.Invitation.rawAttributes.status.values).toEqual([
      'PENDING',
      'ACCEPTED',
      'EXPIRED',
      'REVOKED',
    ]);
    expect(db.Invitation.rawAttributes.role.values).not.toContain('OWNER');
  });

  it('User hasMany Invitation via invitedById with alias invitationsSent', () => {
    const assoc = db.User.associations.invitationsSent;

    expect(assoc).toBeDefined();
    expect(assoc.associationType).toBe('HasMany');
    expect(assoc.foreignKey).toBe('invitedById');
    expect(assoc.target).toBe(db.Invitation);
  });

  it('Invitation belongsTo User via invitedById with alias invitedBy', () => {
    const assoc = db.Invitation.associations.invitedBy;

    expect(assoc).toBeDefined();
    expect(assoc.associationType).toBe('BelongsTo');
    expect(assoc.foreignKey).toBe('invitedById');
    expect(assoc.target).toBe(db.User);
  });

  it('migrations export up and down functions', () => {
    const migrationsDir = path.resolve(__dirname, '..', 'migrations');
    const files = [
      '20270101000001-create-users.cjs',
      '20270101000002-create-invitations.cjs',
    ];

    for (const file of files) {
      const migration = require(path.join(migrationsDir, file));
      expect(typeof migration.up).toBe('function');
      expect(typeof migration.down).toBe('function');
    }
  });
});
