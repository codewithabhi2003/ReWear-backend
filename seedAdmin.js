require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@rewear.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  console.error('❌ ADMIN_PASSWORD is not set in your environment. Add it to .env and re-run.');
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const existing = await User.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    console.log('⚠️  Admin already exists — skipping');
    process.exit(0);
  }

  await User.create({
    name:     'ReWear Admin',
    email:    ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role:     'admin',
  });

  console.log('✅ Admin account created!');
  console.log(`   Email: ${ADMIN_EMAIL}`);
  console.log('   → Password was set from ADMIN_PASSWORD env var.');
  process.exit(0);
}).catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
