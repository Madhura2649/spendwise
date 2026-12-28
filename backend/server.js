const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let useDB = false;
let memoryData = [];

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
    useDB = true;
  })
  .catch((err) => {
    console.log('MongoDB not connected, using Memory Mode - App will still work');
    console.log('Error:', err.message);
  });

const transactionSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  type: String,
  category: String,
  date: { type: Date, default: Date.now }
});

const Transaction = mongoose.model('Transaction', transactionSchema);

app.get('/', (req, res) => res.send('SpendWise Backend Running'));

app.get('/api/transactions', async (req, res) => {
  if (useDB) {
    const data = await Transaction.find().sort({ date: -1 });
    return res.json(data);
  }
  res.json(memoryData);
});

app.post('/api/transactions', async (req, res) => {
  if (useDB) {
    const t = new Transaction(req.body);
    await t.save();
    return res.json(t);
  }
  const newItem = { _id: Date.now().toString(), ...req.body, date: new Date() };
  memoryData.unshift(newItem);
  res.json(newItem);
});

app.delete('/api/transactions/:id', async (req, res) => {
  if (useDB) {
    await Transaction.findByIdAndDelete(req.params.id);
  } else {
    memoryData = memoryData.filter(x => x._id !== req.params.id);
  }
  res.json({ message: 'Deleted' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Backend running on ' + PORT));