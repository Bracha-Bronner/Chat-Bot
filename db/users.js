const User = require('../models/User');
const { generateUUID } = require('../utils/uuid');

async function getUserByUUID(uuid) {
  if (!uuid) return null;
  return await User.findOne({ uuid }).lean();
}

async function getUserByEmail(email) {
  if (!email) return null;
  return await User.findOne({ email: email.toLowerCase().trim() }).lean();
}

async function createUser(email = null) {
  let uuid;
  let isUnique = false;

  while (!isUnique) {
    uuid = generateUUID();
    const exists = await User.exists({ uuid });
    if (!exists) isUnique = true;
  }

  const user = new User({
    uuid,
    email: email ? email.toLowerCase().trim() : undefined,
  });

  await user.save();
  return user;   
}

module.exports = {
  getUserByUUID,
  getUserByEmail,
  createUser,
};
            