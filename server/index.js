// Import packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Create app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoURL = 'mongodb+srv://tools:vgCa66KBDL2Km7HO@tools.en48vqn.mongodb.net/bankDB';

mongoose.connect(mongoURL)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB error:', err));

// Account Schema
const accountSchema = new mongoose.Schema({
    name: String,
    accountNumber: String,
    balance: Number,
    accountType: String
});

// Account Model
const Account = mongoose.model('Account', accountSchema);

// ROUTES

// GET all accounts
app.get('/accounts', async (req, res) => {
    try {
        const accounts = await Account.find();
        res.json(accounts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create account
app.post('/accounts', async (req, res) => {
    try {
        const newAccount = new Account(req.body);
        const saved = await newAccount.save();
        res.json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT update account
app.put('/accounts/:id', async (req, res) => {
    try {
        const updated = await Account.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE account
app.delete('/accounts/:id', async (req, res) => {
    try {
        await Account.findByIdAndDelete(req.params.id);
        res.json({ message: 'Account deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
