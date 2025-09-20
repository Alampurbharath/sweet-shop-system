
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./utils/db');
const authRoutes = require('./routes/authRoutes');
const sweetRoutes = require('./routes/sweetRoutes');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/sweets', sweetRoutes);

const PORT = process.env.PORT || 5000;
db.sync().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to sync DB:', err);
  process.exit(1);
});

module.exports = app;
