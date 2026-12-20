import Contact from '../models/Contact.js';
import { getTransporter } from '../config/mailer.js';
import { escapeHtml } from '../utils/sanitize.js';

function buildNotificationEmail({ name, email, subject, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  return {
    text: `New portfolio message\n\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}\n`,
    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #17172b;">
        <h2 style="margin: 0 0 16px;">New portfolio message</h2>
        <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 0 0 4px;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
        <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
        <p style="margin: 0; padding: 12px; background: #f4f4ff; border-radius: 8px;">${safeMessage}</p>
      </div>
    `,
  };
}

/**
 * POST /api/contact
 * Expects validated + sanitized fields from the validation middleware.
 * Persists to MongoDB first; email notification is best-effort and never
 * causes a "success" response when the database write fails.
 */
export async function submitContact(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      meta: {
        source: 'portfolio-contact-form',
        userAgent: String(req.get('user-agent') || '').slice(0, 300),
      },
    });

    // Optional email notification. A failure here is logged but does not hide
    // the fact that the message was safely stored.
    let emailStatus = 'skipped';
    const transporter = getTransporter();
    if (transporter) {
      try {
        await transporter.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER,
          to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
          replyTo: { name, address: email },
          subject: `[Portfolio] ${subject}`,
          ...buildNotificationEmail({ name, email, subject, message }),
        });
        emailStatus = 'sent';
      } catch (mailError) {
        emailStatus = 'failed';
        console.error('[contact] Email notification failed:', mailError.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: `Thank you, ${name}. Your message has been received — I'll get back to you soon.`,
      data: {
        id: contact._id.toString(),
        receivedAt: contact.createdAt,
        emailNotification: emailStatus,
      },
    });
  } catch (error) {
    return next(error);
  }
}
