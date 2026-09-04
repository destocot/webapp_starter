import nodemailer from 'nodemailer'

interface SendMailOptions {
  to: string
  subject: string
  text: string
  html: string
}

const globalForMailer = globalThis as unknown as {
  transporter: nodemailer.Transporter
}

const transporter =
  globalForMailer.transporter ||
  nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    // port 587 uses STARTTLS, port 465 is TLS from the start
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })

if (process.env.NODE_ENV !== 'production')
  globalForMailer.transporter = transporter

async function sendMail({ to, subject, text, html }: SendMailOptions) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? `MyConcertList <${process.env.SMTP_USER}>`,
    to,
    subject,
    text,
    html,
  })
}

interface ResetPasswordEmailOptions {
  to: string
  name: string
  url: string
}

export async function sendResetPasswordEmail({
  to,
  name,
  url,
}: ResetPasswordEmailOptions) {
  await sendMail({
    to,
    subject: 'Reset your MyConcertList password',
    text: `Hi ${name},\n\nReset your password with this link (valid for 1 hour):\n${url}\n\nIf you didn't request this, ignore this email.`,
    html: `
      <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#18181b">
        <h1 style="font-size:20px;margin:0 0 16px">Reset your password</h1>
        <p style="margin:0 0 16px">Hi ${name}, we got a request to reset your MyConcertList password.</p>
        <p style="margin:0 0 24px">
          <a href="${url}" style="display:inline-block;background:#18181b;color:#fafafa;text-decoration:none;padding:10px 18px;border-radius:8px">Reset password</a>
        </p>
        <p style="margin:0 0 8px;font-size:13px;color:#71717a">This link expires in 1 hour and can only be used once.</p>
        <p style="margin:0;font-size:13px;color:#71717a">If you didn't request this, you can safely ignore this email.</p>
      </div>
    `,
  })
}
