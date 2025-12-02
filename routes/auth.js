
  const express = require('express');
  const router = express.Router();
  const { getUserByUUID, createUser } = require('../db/users');

  router.get('/init', async (req, res) => {
    const clientUUID = req.query.uuid;

    try {
      if (clientUUID) {
        const user = await getUserByUUID(clientUUID);

        if (user) {
          return res.json({ status: 'existing', uuid: clientUUID });
        }

        return res.status(404).json({ status: 'not_found' });
      }

      const newUser = await createUser();
      return res.json({ status: 'new', uuid: newUser.uuid });
    } catch (err) {
      console.error('Error in /auth/init:', err);
      return res.status(500).json({ status: 'error', message: 'server_error' });
    }
  });

  module.exports = router;
