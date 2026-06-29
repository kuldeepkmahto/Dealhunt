import nodemailer from 'nodemailer';

let transporter;

export async function sendPriceAlertEmail({ email, productTitle, targetPrice, currentPrice }) {
  if (!email) return { delivered: false, reason: 'No email provided' };

  if (!process.env.SMTP_HOST) {
    console.log(
      `Mock alert email to ${email}: ${productTitle} target ${targetPrice}, current ${currentPrice}`
    );
    return { delivered: false, reason: 'SMTP not configured' };
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
            }
          : undefined
    });
  }

  await transporter.sendMail({
    from: process.env.ALERT_FROM || 'DealHunt <alerts@dealhunt.local>',
    to: email,
    subject: `DealHunt alert set for ${productTitle}`,
    text: `We will notify you when ${productTitle} drops to your target price. Current price: ${currentPrice}. Target: ${targetPrice}.`
  });

  return { delivered: true };
}
