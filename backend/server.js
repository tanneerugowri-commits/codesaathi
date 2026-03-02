const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const runCodeRoutes = require('./routes/run-code');
const hintRoutes = require('./routes/hint');
const saathiRoutes = require('./routes/saathi');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Add artificial delay for local testing
app.use((req, res, next) => {
  setTimeout(next, 200);
});

app.use('/api/auth', authRoutes);
app.use('/api/run', runCodeRoutes);
app.use('/api/error-helper', hintRoutes);
app.use('/api/saathi', saathiRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'active' });
});

const server = app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

// Create temp execution directory
const fs = require('fs');
const dir = './temp_execution';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}
