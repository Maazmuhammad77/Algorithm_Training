import env from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function buildInvitationUrl(token) {
  return `${env.frontendUrl}/register?token=${encodeURIComponent(token)}`;
}

export async function sendInvitationEmail({ to, invitedByName, role, token, expiresAt }) {
  const { brevoApiKey, fromEmail, fromName } = env.email;

  if (!brevoApiKey || !fromEmail) {
    throw new HttpError(500, 'Email service is not configured');
  }

  const invitationUrl = buildInvitationUrl(token);
  const expiresText = new Date(expiresAt).toUTCString();
  const subject = 'You are invited to join Algorithm Training';

  const textContent = [
    'Hello,',
    '',
    `${invitedByName} has invited you to join the Algorithm Training platform as ${role}.`,
    '',
    `Accept your invitation: ${invitationUrl}`,
    `This invitation expires on: ${expiresText}`,
    '',
    'If you were not expecting this invitation, you can ignore this email.',
  ].join('\n');

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
      <p>Hello,</p>
      <p><strong>${escapeHtml(invitedByName)}</strong> has invited you to join the Algorithm Training platform as <strong>${escapeHtml(role)}</strong>.</p>
      <p>
        <a href="${escapeHtml(invitationUrl)}" style="display: inline-block; padding: 10px 18px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 6px;">
          Accept Invitation
        </a>
      </p>
      <p>Or open this link: <br /><a href="${escapeHtml(invitationUrl)}">${escapeHtml(invitationUrl)}</a></p>
      <p>This invitation expires on: ${escapeHtml(expiresText)}</p>
      <p>If you were not expecting this invitation, you can ignore this email.</p>
    </div>
  `.trim();

  let response;
  try {
    response = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': brevoApiKey,
      },
      body: JSON.stringify({
        sender: { email: fromEmail, name: fromName },
        to: [{ email: to }],
        subject,
        htmlContent,
        textContent,
      }),
    });
  } catch (error) {
    console.error('[email] Brevo request failed:', error.message);
    throw new HttpError(502, 'Failed to send invitation email');
  }

  if (!response.ok) {
    const details = await response.text().catch(() => '');
    console.error(`[email] Brevo responded with ${response.status}: ${details.slice(0, 500)}`);
    throw new HttpError(502, 'Failed to send invitation email');
  }

  return response.json().catch(() => ({}));
}
