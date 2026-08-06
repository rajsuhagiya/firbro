require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const UserDataSchema = new mongoose.Schema({
  _id: { type: String, default: 'default' },
  logs: { type: Object, default: {} },
  bodyweights: { type: Array, default: [] }
});
const UserData = mongoose.model('UserData', UserDataSchema);

if (!process.env.MONGODB_URI) {
  console.error('Missing MONGODB_URI in your .env file. See .env.example.');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });

app.get('/api/data', async (req, res) => {
  try {
    let doc = await UserData.findById('default');
    if (!doc) {
      doc = await UserData.create({ _id: 'default', logs: {}, bodyweights: [] });
    }
    res.json({ logs: doc.logs, bodyweights: doc.bodyweights });
  } catch (err) {
    res.status(500).json({ error: 'Could not load data.' });
  }
});

app.post('/api/data', async (req, res) => {
  try {
    const { logs, bodyweights } = req.body;
    await UserData.findByIdAndUpdate(
      'default',
      { logs: logs || {}, bodyweights: bodyweights || [] },
      { upsert: true, new: true }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Could not save data.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Fitbro running on port ${PORT}`));
