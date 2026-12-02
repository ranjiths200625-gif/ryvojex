import nodemailer from 'nodemailer';
import businessConfig from './businessConfig.js';

const isSmtpConfigured = () => {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  return Boolean(
    SMTP_HOST &&
      SMTP_USER &&
      SMTP_PASS &&
      !SMTP_USER.includes('your_smtp') &&
      !SMTP_PASS.includes('your_smtp')
  );
};

const createTransporter = () => {
  if (!isSmtpConfigured()) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

export const sendEnquiryNotification = async (enquiry, notifyEmail) => {
  const transporter = createTransporter();
  if (!transporter) {
    console.info(
      `[Mailer] SMTP not configured. Enquiry saved to DB (ID: ${enquiry._id}), skipping email dispatch.`
    );
    return { sent: false, reason: 'SMTP not configured' };
  }

  const recipient = notifyEmail || process.env.ENQUIRY_NOTIFY_EMAIL || businessConfig.email;
  const fromAddress = process.env.SMTP_FROM || `"${businessConfig.businessName}" <${process.env.SMTP_USER}>`;

  const quotationBlock = enquiry.quotationDetails?.complexity
    ? `
      <h3>Quotation Request Details</h3>
      <ul>
        <li><strong>Complexity:</strong> ${escapeHtml(enquiry.quotationDetails.complexity)}</li>
        <li><strong>Timeline:</strong> ${escapeHtml(enquiry.quotationDetails.timeline || 'Flexible')}</li>
        <li><strong>Required Features:</strong> ${escapeHtml((enquiry.quotationDetails.features || []).join(', ') || 'None specified')}</li>
        <li><strong>Additional Requirements:</strong> ${escapeHtml(enquiry.quotationDetails.additionalRequirements || 'None')}</li>
      </ul>
    `
    : '';

  const adminHtml = `
    <div style="font-family: Inter, Arial, sans-serif; background:#08080D; color:#FFFFFF; padding:24px; border-radius:12px;">
      <h2 style="color:#9B72FF; margin-top:0;">New Project Enquiry — ${escapeHtml(businessConfig.businessName)}</h2>
      <p><strong>Name:</strong> ${escapeHtml(enquiry.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(enquiry.email)}</p>
      <p><strong>WhatsApp / Phone:</strong> ${escapeHtml(enquiry.phone)}</p>
      <p><strong>Service:</strong> ${escapeHtml(enquiry.service)}</p>
      <p><strong>Budget:</strong> ${escapeHtml(enquiry.budget || 'Not specified')}</p>
      <p><strong>Source:</strong> ${escapeHtml(enquiry.source || 'contact')}</p>
      <p><strong>Description:</strong></p>
      <div style="background:#11111A; padding:12px 16px; border-left:3px solid #6C3BFF; border-radius:6px;">
        ${escapeHtml(enquiry.message).replace(/\n/g, '<br/>')}
      </div>
      ${quotationBlock}
    </div>
  `;

  const clientHtml = `
    <div style="font-family: Inter, Arial, sans-serif; background:#08080D; color:#FFFFFF; padding:24px; border-radius:12px;">
      <h2 style="color:#9B72FF; margin-top:0;">We Received Your Enquiry — ${escapeHtml(businessConfig.businessName)}</h2>
      <p>Hi ${escapeHtml(enquiry.name)},</p>
      <p>Thank you for reaching out to <strong>${escapeHtml(businessConfig.businessName)}</strong> (${escapeHtml(businessConfig.tagline)}).</p>
      <p>We have received your request regarding <strong>${escapeHtml(enquiry.service)}</strong> and our creative team will review your project details and get back to you shortly.</p>
      <p style="color:#C5C5D0;">Best regards,<br/>${escapeHtml(businessConfig.businessName)} Team</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: recipient,
      replyTo: enquiry.email,
      subject: `[RYVOJEX Enquiry] ${enquiry.service} — ${enquiry.name}`,
      html: adminHtml,
    });

    await transporter.sendMail({
      from: fromAddress,
      to: enquiry.email,
      subject: `Thank you for contacting ${businessConfig.businessName}`,
      html: clientHtml,
    });

    return { sent: true };
  } catch (error) {
    console.error(`[Mailer] Failed to send email notification: ${error.message}`);
    return { sent: false, reason: error.message };
  }
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
