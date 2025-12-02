require('dotenv').config();
const { sendUUIDMail } = require('./utils/mailer');

(async () => {
  try {
    console.log("📨 מנסה לשלוח מייל בדיקה...");
    
    await sendUUIDMail(
      "brachi2809@gmail.com",   
      "TESTUUID123456"          
    );

    console.log("✅ המייל נשלח! (אם הוא לא הגיע - הבעיה היא ב-SMTP)");
  } catch (err) {
    console.error("❌ שגיאה בשליחה:", err);
  }
})();
