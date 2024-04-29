const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const WatchlistSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    username: {
        type: String,
        required: true,
        unique: true
    },
    movies: [{ type: Schema.Types.ObjectId, ref: 'Movie' }]
});

const WatchlistModel = mongoose.model('Watchlist', WatchlistSchema, 'watchlists');

module.exports = WatchlistModel;