// ============================================================
// app.js — Express entry point
// ============================================================
require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const projectRoutes = require('./routes/projectRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/admin', projectRoutes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
