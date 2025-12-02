const express = require('express');
const router = express.Router();
const { getUserByUUID } = require('../db/users');

router.post('/', async (req, res) => {
  try {
    const { uuid } = req.body;

    if (!uuid) {
      return res.status(400).json({ error: 'uuid_required' });
    }

    const user = await getUserByUUID(uuid);

    if (!user) {
      return res.status(404).json({ error: 'not_found' });
    }

    return res.json({
      status: 'existing',
      uuid: user.uuid,
    });
  } catch (err) {
    console.error('Error in /login:', err);
    return res.status(500).json({ error: 'server_error' });
  }
});

module.exports = router;
