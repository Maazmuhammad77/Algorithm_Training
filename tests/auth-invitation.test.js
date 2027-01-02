import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Op } from 'sequelize';

vi.mock('../src/services/email.service.js', () => ({
  sendInvitationEmail: vi.fn(async () => ({ messageId: 'mock-message-id' })),
  buildInvitationUrl: (token) => `http://frontend.test/register?token=${token}`,
}));

import app from '../src/app.js';
import db from '../src/models/index.js';
import env from '../src/config/env.js';
import { HttpError } from '../src/utils/httpError.js';
import { sendInvitationEmail } from '../src/services/email.service.js';
import { hashInvitationToken } from '../src/services/invitation.service.js';

const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const prefix = `vitest-${runId}`;
const PASSWORD = 'Password123!';
const passwordHash = await bcrypt.hash(PASSWORD, env.bcrypt.saltRounds);

// Owner bootstrap tests only run when no Owner exists yet in the database.
const existingOwner = await db.User.findOne({ where: { role: 'OWNER' } });
const ownerIsTemporary = !existingOwner;
const userRecords = {};
if (ownerIsTemporary) {
  userRecords.owner = await db.User.create({
    name: 'Temp Owner',
    email: `${prefix}-owner@test.invalid`,
    password: passwordHash,
    role: 'OWNER',
    isActive: true,
  });
}

const tokens = {};

function auth(token) {
  return { Authorization: `Bearer ${token}` };
}

function postInvitation(token, body) {
  return request(app).post('/api/invitations').set(auth(token)).send(body);
}

function lastEmailPayload() {
  const calls = sendInvitationEmail.mock.calls;
  return calls[calls.length - 1][0];
}

async function createInvitationViaApi(actorToken, overrides = {}) {
  const email = overrides.email ?? `${prefix}-invitee-${Math.random().toString(36).slice(2, 8)}@test.invalid`;
  const res = await postInvitation(actorToken, {
    email,
    role: overrides.role ?? 'TRAINEE',
  });
  expect(res.status).toBe(201);
  const payload = lastEmailPayload();
  return {
    rawToken: payload.token,
    email: res.body.data.invitation.email,
    invitation: res.body.data.invitation,
  };
}

async function registerViaApi({ token, name = 'New User', email, password = PASSWORD }) {
  return request(app).post('/api/auth/register').send({ token, name, email, password });
}

async function insertRawInvitation({ email, role = 'TRAINEE', status = 'PENDING', expiresAt, rawToken }) {
  return db.Invitation.create({
    email,
    role,
    invitedById: userRecords.admin.id,
    tokenHash: hashInvitationToken(rawToken),
    status,
    expiresAt,
  });
}

beforeAll(async () => {
  const base = [
    ['admin', 'ADMIN'],
    ['manager', 'MANAGER'],
    ['trainee', 'TRAINEE'],
  ];
  for (const [key, role] of base) {
    userRecords[key] = await db.User.create({
      name: `Test ${key}`,
      email: `${prefix}-${key}@test.invalid`,
      password: passwordHash,
      role,
      isActive: true,
    });
  }

  for (const key of ['admin', 'manager', 'trainee', 'owner']) {
    if (!userRecords[key]) continue;
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: userRecords[key].email, password: PASSWORD });
    expect(res.status).toBe(200);
    tokens[key] = res.body.data.token;
  }
});

afterAll(async () => {
  const testUsers = await db.User.findAll({ where: { email: { [Op.like]: `${prefix}%` } } });
  const ids = testUsers.map((u) => u.id);
  if (ids.length > 0) {
    await db.Invitation.destroy({
      where: {
        [Op.or]: [
          { email: { [Op.like]: `${prefix}%` } },
          { invitedById: { [Op.in]: ids } },
        ],
      },
    });
  }
  await db.User.destroy({ where: { email: { [Op.like]: `${prefix}%` } } });
  await db.sequelize.close();
});

beforeEach(() => {
  sendInvitationEmail.mockClear();
});

describe('POST /api/invitations — authorization rules', () => {
  it('rejects unauthenticated requests with 401', async () => {
    const res = await request(app)
      .post('/api/invitations')
      .send({ email: `${prefix}-x@test.invalid`, role: 'TRAINEE' });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('rejects a Trainee trying to create an invitation with 403', async () => {
    const res = await postInvitation(tokens.trainee, {
      email: `${prefix}-x@test.invalid`,
      role: 'TRAINEE',
    });
    expect(res.status).toBe(403);
    expect(sendInvitationEmail).not.toHaveBeenCalled();
  });

  it('Manager cannot invite ADMIN or MANAGER', async () => {
    for (const role of ['ADMIN', 'MANAGER']) {
      const res = await postInvitation(tokens.manager, {
        email: `${prefix}-blocked-${role.toLowerCase()}@test.invalid`,
        role,
      });
      expect(res.status).toBe(403);
    }
    expect(sendInvitationEmail).not.toHaveBeenCalled();
  });

  it('Manager can invite a TRAINEE and only tokenHash + safe fields are stored/returned', async () => {
    const email = `${prefix}-manager-invitee@test.invalid`;
    const res = await postInvitation(tokens.manager, { email, role: 'TRAINEE' });

    expect(res.status).toBe(201);
    const { invitation } = res.body.data;
    expect(invitation).toMatchObject({
      email,
      role: 'TRAINEE',
      status: 'PENDING',
      invitedById: userRecords.manager.id,
      acceptedAt: null,
    });
    expect(invitation.tokenHash).toBeUndefined();
    expect(invitation.token).toBeUndefined();
    expect(JSON.stringify(res.body)).not.toContain('tokenHash');

    const payload = lastEmailPayload();
    expect(payload.to).toBe(email);
    expect(payload.role).toBe('TRAINEE');
    expect(payload.token).toMatch(/^[a-f0-9]{64}$/);

    const stored = await db.Invitation.findByPk(invitation.id);
    expect(stored.tokenHash).toBe(hashInvitationToken(payload.token));
    expect(stored.tokenHash).not.toBe(payload.token);

    const ttlMs = new Date(invitation.expiresAt).getTime() - Date.now();
    expect(ttlMs).toBeGreaterThan(167 * 60 * 60 * 1000);
    expect(ttlMs).toBeLessThanOrEqual(168 * 60 * 60 * 1000 + 5000);
  });

  it('Admin can invite MANAGER and TRAINEE but cannot invite ADMIN', async () => {
    for (const role of ['MANAGER', 'TRAINEE']) {
      const res = await postInvitation(tokens.admin, {
        email: `${prefix}-admin-invites-${role.toLowerCase()}@test.invalid`,
        role,
      });
      expect(res.status).toBe(201);
      expect(res.body.data.invitation.role).toBe(role);
    }

    const forbidden = await postInvitation(tokens.admin, {
      email: `${prefix}-admin-invites-admin@test.invalid`,
      role: 'ADMIN',
    });
    expect(forbidden.status).toBe(403);
  });

  it('no role can invite an OWNER (invalid invitation role)', async () => {
    const res = await postInvitation(tokens.admin, {
      email: `${prefix}-owner2@test.invalid`,
      role: 'OWNER',
    });
    expect(res.status).toBe(400);
  });

  it.skipIf(!ownerIsTemporary)('Owner can invite ADMIN, MANAGER and TRAINEE', async () => {
    for (const role of ['ADMIN', 'MANAGER', 'TRAINEE']) {
      const res = await postInvitation(tokens.owner, {
        email: `${prefix}-owner-invites-${role.toLowerCase()}@test.invalid`,
        role,
      });
      expect(res.status).toBe(201);
      expect(res.body.data.invitation.role).toBe(role);
      expect(res.body.data.invitation.invitedById).toBe(userRecords.owner.id);
    }
  });

  it('validates input: email, role, expiresAt, existing user', async () => {
    expect(
      (await postInvitation(tokens.admin, { email: 'not-an-email', role: 'TRAINEE' })).status,
    ).toBe(400);
    expect(
      (await postInvitation(tokens.admin, { email: `${prefix}-r@test.invalid`, role: 'SUPERUSER' }))
        .status,
    ).toBe(400);
    expect(
      (
        await postInvitation(tokens.admin, {
          email: `${prefix}-past@test.invalid`,
          role: 'TRAINEE',
          expiresAt: new Date(Date.now() - 60_000).toISOString(),
        })
      ).status,
    ).toBe(400);
    expect(
      (
        await postInvitation(tokens.admin, {
          email: userRecords.trainee.email,
          role: 'TRAINEE',
        })
      ).status,
    ).toBe(409);
    expect(sendInvitationEmail).not.toHaveBeenCalled();
  });

  it('normalizes the invited email and accepts a custom future expiresAt', async () => {
    const email = `  ${prefix}-MixedCase@TEST.invalid  `;
    const expiresAt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
    const res = await postInvitation(tokens.admin, { email, role: 'trainee', expiresAt });

    expect(res.status).toBe(201);
    expect(res.body.data.invitation.email).toBe(`${prefix}-mixedcase@test.invalid`);
    expect(new Date(res.body.data.invitation.expiresAt).toISOString()).toBe(expiresAt);
  });

  it('rolls back invitation creation when the email cannot be sent', async () => {
    const email = `${prefix}-email-fail@test.invalid`;
    sendInvitationEmail.mockRejectedValueOnce(new HttpError(502, 'Failed to send invitation email'));

    const res = await postInvitation(tokens.admin, { email, role: 'TRAINEE' });

    expect(res.status).toBe(502);
    const stored = await db.Invitation.findOne({ where: { email } });
    expect(stored).toBeNull();
  });
});

describe('GET /api/invitations/validate', () => {
  it('returns 400 when the token is missing or invalid', async () => {
    expect((await request(app).get('/api/invitations/validate')).status).toBe(400);
    expect(
      (await request(app).get('/api/invitations/validate').query({ token: 'deadbeef' })).status,
    ).toBe(400);
  });

  it('returns invitation details for a valid token without exposing the hash', async () => {
    const { rawToken, email, invitation } = await createInvitationViaApi(tokens.admin);

    const res = await request(app)
      .get('/api/invitations/validate')
      .query({ token: rawToken });

    expect(res.status).toBe(200);
    expect(res.body.data.invitation).toMatchObject({
      email,
      role: 'TRAINEE',
      status: 'PENDING',
    });
    expect(res.body.data.invitation.tokenHash).toBeUndefined();
    expect(res.body.data.invitation.id).toBeUndefined();
    expect(invitation.id).toBeDefined();
  });

  it('rejects an expired invitation and marks it EXPIRED in the database', async () => {
    const rawToken = `expired-${runId}-token`;
    const email = `${prefix}-expired@test.invalid`;
    const invitation = await insertRawInvitation({
      email,
      rawToken,
      expiresAt: new Date(Date.now() - 60_000),
    });

    const res = await request(app).get('/api/invitations/validate').query({ token: rawToken });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Invitation has expired');
    await invitation.reload();
    expect(invitation.status).toBe('EXPIRED');
  });

  it('rejects a revoked invitation', async () => {
    const rawToken = `revoked-${runId}-token`;
    await insertRawInvitation({
      email: `${prefix}-revoked@test.invalid`,
      rawToken,
      status: 'REVOKED',
      expiresAt: new Date(Date.now() + 60_000),
    });

    const res = await request(app).get('/api/invitations/validate').query({ token: rawToken });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Invitation has been revoked');
  });
});

describe('POST /api/auth/register', () => {
  it('requires a valid invitation token, name, email and password', async () => {
    const { rawToken, email } = await createInvitationViaApi(tokens.admin);

    expect(
      (await registerViaApi({ token: '', email, name: 'A', password: PASSWORD })).status,
    ).toBe(400);
    expect(
      (await registerViaApi({ token: 'invalid-token', email, name: 'A', password: PASSWORD })).status,
    ).toBe(400);
    expect(
      (await registerViaApi({ token: rawToken, email, name: '', password: PASSWORD })).status,
    ).toBe(400);
    expect(
      (await registerViaApi({ token: rawToken, email, name: 'A', password: 'short' })).status,
    ).toBe(400);
    expect(
      (await registerViaApi({ token: rawToken, email: 'not-an-email', name: 'A', password: PASSWORD }))
        .status,
    ).toBe(400);
  });

  it('rejects registration when the email does not match the invitation and keeps it PENDING', async () => {
    const { rawToken, email, invitation } = await createInvitationViaApi(tokens.admin);

    const res = await registerViaApi({
      token: rawToken,
      email: `${prefix}-different@test.invalid`,
      name: 'Wrong Email',
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Email does not match the invited email address');
    const stored = await db.Invitation.findByPk(invitation.id);
    expect(stored.status).toBe('PENDING');
    expect(await db.User.findOne({ where: { email } })).toBeNull();
  });

  it('registers the user with the invitation role (ignoring client role), hashes the password and accepts the invitation', async () => {
    const { rawToken, email, invitation } = await createInvitationViaApi(tokens.admin, { role: 'TRAINEE' });
    const upperEmail = email.toUpperCase();

    const res = await registerViaApi({
      token: rawToken,
      name: '  Registered Trainee  ',
      email: upperEmail,
      password: PASSWORD,
      role: 'ADMIN', // must be ignored
    });

    expect(res.status).toBe(201);
    expect(res.body.data.token).toBeTruthy();
    expect(res.body.data.user).toMatchObject({
      name: 'Registered Trainee',
      email,
      role: 'TRAINEE',
      isActive: true,
    });
    expect(res.body.data.user.password).toBeUndefined();
    expect(JSON.stringify(res.body)).not.toContain('password');

    const storedUser = await db.User.findOne({ where: { email } });
    expect(storedUser.password).not.toBe(PASSWORD);
    expect(storedUser.password.startsWith('$2')).toBe(true);
    expect(await bcrypt.compare(PASSWORD, storedUser.password)).toBe(true);
    expect(storedUser.role).toBe('TRAINEE');

    const storedInvitation = await db.Invitation.findByPk(invitation.id);
    expect(storedInvitation.status).toBe('ACCEPTED');
    expect(storedInvitation.acceptedAt).toBeInstanceOf(Date);

    // The returned JWT authenticates the new user.
    const me = await request(app)
      .get('/api/auth/me')
      .set(auth(res.body.data.token));
    expect(me.status).toBe(200);
    expect(me.body.data.user.id).toBe(storedUser.id);

    // The invitation token cannot be reused.
    const reuse = await registerViaApi({
      token: rawToken,
      name: 'Another',
      email,
      password: PASSWORD,
    });
    expect(reuse.status).toBe(400);
    expect(reuse.body.message).toBe('Invitation has already been used');

    const validate = await request(app).get('/api/invitations/validate').query({ token: rawToken });
    expect(validate.status).toBe(400);
    expect(validate.body.message).toBe('Invitation has already been used');
  });

  it('rejects registration with an expired invitation', async () => {
    const rawToken = `reg-expired-${runId}-token`;
    const email = `${prefix}-reg-expired@test.invalid`;
    const invitation = await insertRawInvitation({
      email,
      rawToken,
      expiresAt: new Date(Date.now() - 60_000),
    });

    const res = await registerViaApi({ token: rawToken, email, name: 'Expired User' });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Invitation has expired');
    await invitation.reload();
    expect(invitation.status).toBe('EXPIRED');
    expect(await db.User.findOne({ where: { email } })).toBeNull();
  });

  it('rejects registration with a revoked invitation', async () => {
    const rawToken = `reg-revoked-${runId}-token`;
    const email = `${prefix}-reg-revoked@test.invalid`;
    await insertRawInvitation({
      email,
      rawToken,
      status: 'REVOKED',
      expiresAt: new Date(Date.now() + 60_000),
    });

    const res = await registerViaApi({ token: rawToken, email, name: 'Revoked User' });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Invitation has been revoked');
  });

  it('rejects registration when an account with the email already exists', async () => {
    const email = `${prefix}-dup-account@test.invalid`;
    const first = await createInvitationViaApi(tokens.admin, { email });
    const firstReg = await registerViaApi({ token: first.rawToken, email, name: 'First' });
    expect(firstReg.status).toBe(201);

    // A second invitation created directly in DB for the same email cannot be used to register.
    const secondRawToken = `dup-${runId}-token`;
    const secondInvitation = await insertRawInvitation({
      email,
      rawToken: secondRawToken,
      expiresAt: new Date(Date.now() + 60_000),
    });

    const res = await registerViaApi({ token: secondRawToken, email, name: 'Second' });
    expect(res.status).toBe(409);
    await secondInvitation.reload();
    expect(secondInvitation.status).toBe('PENDING');
  });
});

describe('POST /api/auth/login, GET /api/auth/me and JWT verification', () => {
  it('logs in an active user with correct credentials and returns user + JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: userRecords.admin.email.toUpperCase(), password: PASSWORD });

    expect(res.status).toBe(200);
    expect(res.body.data.user).toMatchObject({
      id: userRecords.admin.id,
      email: userRecords.admin.email,
      role: 'ADMIN',
    });
    expect(res.body.data.user.password).toBeUndefined();

    const payload = jwt.verify(res.body.data.token, env.jwt.secret);
    expect(payload.sub).toBe(userRecords.admin.id);
    expect(payload.role).toBeUndefined();
  });

  it('rejects wrong password and unknown email with 401', async () => {
    const wrong = await request(app)
      .post('/api/auth/login')
      .send({ email: userRecords.admin.email, password: 'WrongPassword123!' });
    expect(wrong.status).toBe(401);

    const unknown = await request(app)
      .post('/api/auth/login')
      .send({ email: `${prefix}-nobody@test.invalid`, password: PASSWORD });
    expect(unknown.status).toBe(401);
  });

  it('rejects missing credentials with 400', async () => {
    expect((await request(app).post('/api/auth/login').send({ email: userRecords.admin.email })).status).toBe(400);
    expect((await request(app).post('/api/auth/login').send({})).status).toBe(400);
  });

  it('blocks inactive users from logging in with 403', async () => {
    const inactive = await db.User.create({
      name: 'Inactive User',
      email: `${prefix}-inactive@test.invalid`,
      password: passwordHash,
      role: 'TRAINEE',
      isActive: false,
    });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: inactive.email, password: PASSWORD });

    expect(res.status).toBe(403);
  });

  it('GET /api/auth/me requires a valid Bearer token', async () => {
    expect((await request(app).get('/api/auth/me')).status).toBe(401);
    expect(
      (await request(app).get('/api/auth/me').set(auth('not-a-jwt'))).status,
    ).toBe(401);

    const wrongSecret = jwt.sign({ sub: userRecords.admin.id }, 'wrong-secret');
    expect(
      (await request(app).get('/api/auth/me').set(auth(wrongSecret))).status,
    ).toBe(401);

    const expired = jwt.sign({ sub: userRecords.admin.id }, env.jwt.secret, { expiresIn: -10 });
    expect(
      (await request(app).get('/api/auth/me').set(auth(expired))).status,
    ).toBe(401);
  });

  it('returns the current user without the password field for a valid token', async () => {
    const res = await request(app).get('/api/auth/me').set(auth(tokens.manager));

    expect(res.status).toBe(200);
    expect(res.body.data.user).toMatchObject({
      id: userRecords.manager.id,
      email: userRecords.manager.email,
      role: 'MANAGER',
    });
    expect(res.body.data.user.password).toBeUndefined();
  });

  it('rejects a previously issued token once the user is deactivated', async () => {
    const email = `${prefix}-deactivate@test.invalid`;
    const { rawToken } = await createInvitationViaApi(tokens.admin, { email });
    const registration = await registerViaApi({ token: rawToken, email, name: 'Deactivate Me' });
    expect(registration.status).toBe(201);
    const { token, user } = registration.body.data;

    expect((await request(app).get('/api/auth/me').set(auth(token))).status).toBe(200);

    await db.User.update({ isActive: false }, { where: { id: user.id } });

    expect((await request(app).get('/api/auth/me').set(auth(token))).status).toBe(401);
  });

  it('reflects role changes from the database even if the JWT was issued earlier', async () => {
    const email = `${prefix}-rolechange@test.invalid`;
    const { rawToken } = await createInvitationViaApi(tokens.admin, { email, role: 'TRAINEE' });
    const registration = await registerViaApi({ token: rawToken, email, name: 'Role Change' });
    const { token, user } = registration.body.data;

    // Trainee cannot invite.
    expect(
      (await postInvitation(token, { email: `${prefix}-x1@test.invalid`, role: 'TRAINEE' })).status,
    ).toBe(403);

    await db.User.update({ role: 'ADMIN' }, { where: { id: user.id } });

    // Same token now acts as Admin (role read from DB, not token).
    expect(
      (await postInvitation(token, { email: `${prefix}-x2@test.invalid`, role: 'MANAGER' })).status,
    ).toBe(201);
  });
});
