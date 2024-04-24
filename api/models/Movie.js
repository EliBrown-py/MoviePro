const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
<<<<<<< HEAD

=======
  _id: mongoose.Schema.Types.ObjectId,
>>>>>>> upstream/main
  title: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  cast: {
    type: [String],
    required: true
  },
  genres: {
    type: [String],
    required: true
  },
  href: {
    type: String,
    required: true
  },
  extract: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
<<<<<<< HEAD
    required: true
  },
  thumbnail_width: {
    type: Number,
    required: true
  },
  thumbnail_height: {
    type: Number,
    required: true
=======
    required: false
  },
  thumbnail_width: {
    type: Number,
    required: false
  },
  thumbnail_height: {
    type: Number,
    required: false
>>>>>>> upstream/main
  }
});


const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;
