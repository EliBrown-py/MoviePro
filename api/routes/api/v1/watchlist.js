const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Movie = require('../../../models/Movie');
const User = require('../../../models/User');
const Watchlist = require('../../../models/Watchlist');


// Get user's watchlist
router.get('/:userId', async (req, res) => {
    try {
      const userId = req.params.userId;
  
      // Check if the watchlist exists for the user
      const watchlist = await Watchlist.findOne({ userId: userId });
      if (!watchlist) {
        return res.status(404).json({ error: 'Watchlist not found' });
      }
  
      // Return the user's watchlist
      res.status(200).json({ movies: watchlist.movies });
    } catch (error) {
      console.error('Error fetching user watchlist:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });

// Add a movie to the user's watchlist
router.post('/:userId/add', async (req, res) => {
  try {
    const userId = req.params.userId;
    const username = req.body.username;
    const movieId = req.body.movieId;


    // Check if the user already has a watchlist
    let watchlist = await Watchlist.findOne({ userId: userId });

    // If the user doesn't have a watchlist, create a new one
    if (!watchlist) {
      watchlist = new Watchlist({ userId: userId, username: username, movies: [movieId] });
    } else {
      // If the user has a watchlist, add the movie to it if it's not already there
      if (!watchlist.movies.includes(movieId)) {
        watchlist.movies.push(movieId);
      }
    }

    await watchlist.save();

    res.status(200).json({ message: 'Movie added to watchlist successfully' });
  } catch (error) {
    console.error('Error adding movie to watchlist:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.delete('/:userId/remove/:movieId', async (req, res) => {
    try {
        const { userId, movieId } = req.params;

        // Find the user's watchlist based on the user ID and remove the movie ID from the movies array
        await Watchlist.updateOne({ userId: userId }, { $pull: { movies: movieId } });

        res.status(200).json({ message: 'Movie removed from watchlist' });
    } catch (error) {
        console.error('Error removing movie from watchlist:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});



module.exports = router;
