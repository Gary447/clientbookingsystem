import nodemailer from 'nodemailer';
import { formatBookingDate, formatBookingTime } from './bookingSlots';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export interface EmailBookingDetails {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingDate: string;
  bookingTime: string;
  service: string;
  servicePrice: string;
}

function buildCustomerEmailHtml(details: EmailBookingDetails): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Confirmation</title>
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background: #f8fafc; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.07); }
    .header { background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 40px 32px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 26px; font-weight: 700; }
    .header p { color: #c7d2fe; margin: 8px 0 0; font-size: 15px; }
    .checkmark { background: rgba(255,255,255,0.2); border-radius: 50%; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; }
    .body { padding: 40px 32px; }
    .greeting { font-size: 18px; color: #1e1b4b; font-weight: 600; margin-bottom: 8px; }
    .intro { color: #64748b; font-size: 15px; line-height: 1.6; margin-bottom: 32px; }
    .details-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 24px; margin-bottom: 24px; }
    .details-card h2 { font-size: 14px; font-weight: 700; color: #4f46e5; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 16px; }
    .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
    .detail-row:last-child { border-bottom: none; }
    .detail-label { color: #64748b; font-size: 14px; }
    .detail-value { color: #1e293b; font-size: 14px; font-weight: 600; text-align: right; }
    .price-row { background: #eef2ff; border-radius: 8px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; margin-top: 16px; }
    .price-label { color: #4f46e5; font-weight: 600; font-size: 15px; }
    .price-value { color: #4338ca; font-size: 20px; font-weight: 700; }
    .footer-note { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; font-size: 14px; color: #166534; line-height: 1.5; margin-top: 24px; }
    .footer { background: #f8fafc; padding: 24px 32px; text-align: center; border-top: 1px solid #e2e8f0; }
    .footer p { color: #94a3b8; font-size: 13px; margin: 4px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="checkmark">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <h1>Booking Confirmed!</h1>
      <p>Your payment was successful and your slot is reserved.</p>
    </div>
    <div class="body">
      <p class="greeting">Hi ${details.customerName},</p>
      <p class="intro">Thank you for your booking! We're looking forward to seeing you. Below are your booking details for reference.</p>

      <div class="details-card">
        <h2>Booking Details</h2>
        <div class="detail-row">
          <span class="detail-label">Service</span>
          <span class="detail-value">${details.service}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Date</span>
          <span class="detail-value">${formatBookingDate(details.bookingDate)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Time</span>
          <span class="detail-value">${formatBookingTime(details.bookingTime)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Name</span>
          <span class="detail-value">${details.customerName}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Email</span>
          <span class="detail-value">${details.customerEmail}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Phone</span>
          <span class="detail-value">${details.customerPhone}</span>
        </div>
      </div>

      <div class="price-row">
        <span class="price-label">Amount Paid</span>
        <span class="price-value">${details.servicePrice}</span>
      </div>

      <div class="footer-note">
        <strong>Need to reschedule or have questions?</strong><br/>
        Please contact us as soon as possible at <strong>${process.env.ADMIN_EMAIL || 'admin@yourbusiness.com'}</strong>.
        We kindly ask for at least 24 hours notice for any cancellations or changes.
      </div>
    </div>
    <div class="footer">
      <p>This is an automated confirmation email. Please keep it for your records.</p>
      <p>© ${new Date().getFullYear()} Professional Booking Services</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

function buildAdminEmailHtml(details: EmailBookingDetails): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; background: #f8fafc; margin: 0; padding: 20px; }
    .container { max-width: 560px; margin: 0 auto; background: white; border-radius: 10px; padding: 32px; border: 2px solid #4f46e5; }
    h1 { color: #4f46e5; font-size: 22px; margin: 0 0 4px; }
    .badge { display: inline-block; background: #dcfce7; color: #166534; padding: 4px 12px; border-radius: 20px; font-size: 13px; font-weight: 600; margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
    td:first-child { color: #64748b; width: 40%; }
    td:last-child { color: #1e293b; font-weight: 600; }
    tr:last-child td { border-bottom: none; }
  </style>
</head>
<body>
  <div class="container">
    <h1>New Booking Received</h1>
    <div class="badge">✓ Payment Confirmed</div>
    <table>
      <tr><td>Service</td><td>${details.service}</td></tr>
      <tr><td>Date</td><td>${formatBookingDate(details.bookingDate)}</td></tr>
      <tr><td>Time</td><td>${formatBookingTime(details.bookingTime)}</td></tr>
      <tr><td>Client Name</td><td>${details.customerName}</td></tr>
      <tr><td>Email</td><td>${details.customerEmail}</td></tr>
      <tr><td>Phone</td><td>${details.customerPhone}</td></tr>
      <tr><td>Amount Paid</td><td>${details.servicePrice}</td></tr>
      <tr><td>Booked At</td><td>${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}</td></tr>
    </table>
  </div>
</body>
</html>
  `.trim();
}

export async function sendConfirmationEmail(details: EmailBookingDetails): Promise<void> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const fromAddress = process.env.SMTP_USER;

  // Send confirmation to customer
  await transporter.sendMail({
    from: `"Booking System" <${fromAddress}>`,
    to: details.customerEmail,
    subject: `Booking Confirmed: ${details.service} on ${formatBookingDate(details.bookingDate)}`,
    html: buildCustomerEmailHtml(details),
  });

  // Send notification to admin
  if (adminEmail) {
    await transporter.sendMail({
      from: `"Booking System" <${fromAddress}>`,
      to: adminEmail,
      subject: `New Booking: ${details.customerName} — ${details.service} on ${formatBookingDate(details.bookingDate)}`,
      html: buildAdminEmailHtml(details),
    });
  }
}
