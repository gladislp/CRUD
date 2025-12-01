const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const songRoutes = require('./routes/songRoutes');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());
mongoose.connect(MONGO_URI)
    .then(() => console.log('connected to mongodb'))
    .catch((err) => console.error('could not connect to mongodb: ', err));

app.get('/', (req, res) => {
    res.send('song API is running')
});

app.use('/api/song', songRoutes);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});