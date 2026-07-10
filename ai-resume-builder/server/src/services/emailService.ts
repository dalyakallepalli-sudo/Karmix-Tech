import { env } from "../config/env";

interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
}

/**
 * Minimal email sending abstraction. In development (or when no provider is
 * configured) this logs the email to the console instead of sending it, so
 * the password-reset flow is fully testable without a real mail account.
 *
 * To go live: install a provider SDK (e.g. `resend` or `@sendgrid/mail`),
 * set its API key as an env var, and replace the body of this function —
 * no other file needs to change since callers only depend on `sendEmail`.
 */
export const sendEmail = async ({ to, subject, html }: SendEmailInput): Promise<void> => {
  if (env.nodeEnv !== "production") {
    console.log(`[EMAIL:DEV] To: ${to} | Subject: ${subject}\n${html}`);
    return;
  }

  // Example wiring for a real provider once EMAIL_API_KEY is set:
  // const resend = new Resend(process.env.EMAIL_API_KEY);
  // await resend.emails.send({ from: "ResumeAI <no-reply@yourdomain.com>", to, subject, html });

  console.warn("[EMAIL] No email provider configured — logging instead of sending.");
  console.log(`[EMAIL] To: ${to} | Subject: ${subject}\n${html}`);
};

export const buildResetPasswordEmail = (resetUrl: string): string => `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
    <h2 style="color:#2563EB;">Reset your password</h2>
    <p>We received a request to reset your ResumeAI password. Click the button below to choose a new one. This link expires in 1 hour.</p>
    <p style="margin: 24px 0;">
      <a href="${resetUrl}" style="background:#2563EB;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">
        Reset Password
      </a>
    </p>
    <p>If you didn't request this, you can safely ignore this email.</p>
  </div>
`;
