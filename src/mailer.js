import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

export async function sendDigestEmail({ subject, html, text }) {
  const mailOptions = {
    from: `"WhatsApp Digest" <${process.env.EMAIL_USER}>`,
    to: process.env.DIGEST_RECIPIENT,
    subject,
    text,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Digest email sent:', info.messageId);
    return info;
  } catch (err) {
    console.error('⚠️ First send attempt failed, retrying once:', err.message);
    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Digest email sent on retry:', info.messageId);
    return info;
  }
}
