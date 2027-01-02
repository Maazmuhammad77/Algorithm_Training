import { describe, it, expect } from 'vitest';
import {
  canInviteRole,
  hashInvitationToken,
  generateInvitationToken,
  INVITATION_ROLES,
} from '../src/services/invitation.service.js';

describe('Invitation permission matrix (business rules §3)', () => {
  it('Owner can invite Admins, Managers and Trainees', () => {
    expect(canInviteRole('OWNER', 'ADMIN')).toBe(true);
    expect(canInviteRole('OWNER', 'MANAGER')).toBe(true);
    expect(canInviteRole('OWNER', 'TRAINEE')).toBe(true);
  });

  it('Admin can invite Managers and Trainees but not Admins', () => {
    expect(canInviteRole('ADMIN', 'MANAGER')).toBe(true);
    expect(canInviteRole('ADMIN', 'TRAINEE')).toBe(true);
    expect(canInviteRole('ADMIN', 'ADMIN')).toBe(false);
    expect(canInviteRole('ADMIN', 'OWNER')).toBe(false);
  });

  it('Manager can invite only Trainees', () => {
    expect(canInviteRole('MANAGER', 'TRAINEE')).toBe(true);
    expect(canInviteRole('MANAGER', 'MANAGER')).toBe(false);
    expect(canInviteRole('MANAGER', 'ADMIN')).toBe(false);
    expect(canInviteRole('MANAGER', 'OWNER')).toBe(false);
  });

  it('Trainee cannot invite anyone and OWNER is never an invitation role', () => {
    for (const role of INVITATION_ROLES) {
      expect(canInviteRole('TRAINEE', role)).toBe(false);
    }
    expect(INVITATION_ROLES).toEqual(['ADMIN', 'MANAGER', 'TRAINEE']);
    expect(INVITATION_ROLES).not.toContain('OWNER');
  });

  it('invitation tokens are random and stored as SHA-256 hashes', () => {
    const token = generateInvitationToken();
    const hash = hashInvitationToken(token);

    expect(token).toMatch(/^[a-f0-9]{64}$/);
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
    expect(hash).not.toBe(token);
    expect(hashInvitationToken(token)).toBe(hash);
    expect(generateInvitationToken()).not.toBe(token);
  });
});
