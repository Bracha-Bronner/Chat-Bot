
const express = require('express');
const router = express.Router();
const { getUserByEmail, createUser } = require('../db/users');
const { sendUUIDMail } = require('../utils/mailer');

router.post('/', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'email_required' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    let user = await getUserByEmail(normalizedEmail);

    if (!user) {
      const newUser = await createUser(normalizedEmail);
      user = { uuid: newUser.uuid, email: normalizedEmail };
    }

    await sendUUIDMail(normalizedEmail, user.uuid);

    return res.json({
      status: 'ok',
      message: 'email_sent',
      uuid: user.uuid, 
    });
  } catch (err) {
    console.error('Error in /register:', err);
    return res.status(500).json({ error: 'server_error' });
  }
});

module.exports = router;
