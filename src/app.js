require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { sequelize } = require('./models')

const app = express();

// Security & parsing
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*' }));
app.use(express.json({ limit: '200kb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/projects', require('./routes/projects'));
app.use('/bids', require('./routes/bids'));
app.use('/milestones', require('./routes/milestones'));

app.get('/health', (req, res) => res.json({ ok: true }));

// Start
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // use migrations for prod in real systems
    const port = process.env.PORT || 5200;
    app.listen(port, () => console.log(`API running on :${port}`));
  } catch (e) {
    console.error('DB connection failed:', e);
    process.exit(1);
  }
})();
