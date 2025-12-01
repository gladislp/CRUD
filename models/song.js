// models/song.js
const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    album: {
        type: String,
        required: false
    },
    singer: {
        type: String,
        required: true
    },
    durationSong: {
        type: String, //contoh: "3:45"
        required: true
    },
    dateRelease: {
        type: Date, //contoh: "2020-10-26"
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Song', SongSchema);