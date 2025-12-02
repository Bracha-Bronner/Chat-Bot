
require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * @param {string} toEmail - כתובת הנמען
 * @param {string} uuid - קוד אישי
 */
async function sendUUIDMail(toEmail, uuid) {

  const from = `"Mentalica" <${process.env.EMAIL_USER}>`;

  const mailOptions = {
    from,
    to: toEmail,
    subject: 'הקוד האישי שלך למערכת',
    text:
      `שלום,\n\n` +
      `זהו הקוד האישי שלך למערכת:\n` +
      `${uuid}\n\n` +
      `שמרי עליו – זה המפתח להמשך שימוש במערכת גם ממכשירים אחרים.\n`,
  };

  try {
    console.log('📧 sendUUIDMail: מנסה לשלוח מייל...', {
      to: toEmail,
      from,
      uuid,
    });

    const info = await transporter.sendMail(mailOptions);

    console.log('✅ sendUUIDMail: המייל נשלח בהצלחה!', {
      messageId: info.messageId,
      response: info.response,
    });

    return info;

  } catch (err) {
    console.error('❌ sendUUIDMail: שגיאה בשליחת מייל', err);
    throw err;
  }
}

module.exports = {
  sendUUIDMail,
};
