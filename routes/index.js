var express = require('express');
var router = express.Router();
const Title = require('../models/title');
// Require login before accessing protected routes
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/users/login');
  }

  next();
}

/* GET home page: load all titles from MongoDB and send them to the view */
router.get('/', async function(req, res, next) {
  try {
    const titles = await Title.find({});   // get every title
    res.render('index', { title: 'CineScout', titles: titles });
  } catch (err) {
    next(err);   // show the error page if the database query fails
  }
});

router.get('/movies/add', function(req, res) {
  res.render('addMovie', { title: 'Add Movie - CineScout' });
});
router.post('/movies/add', async function(req, res, next) {
  try {
    const newMovie = new Title({
      title: req.body.title,
      type: 'Movie',
      genre: req.body.genre,
      platform: req.body.platform,
      year: req.body.year,
      rating: req.body.rating
    });

    await newMovie.save();
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});
// Display the edit movie page for logged-in users
router.get('/movies/edit/:id', requireLogin, async function(req, res, next) {
  try {
    const movie = await Title.findById(req.params.id);

    if (!movie) {
      return res.status(404).send('Movie not found');
    }

    res.render('editMovie', {
      title: 'Edit Movie - CineScout',
      movie: movie
    });
  } catch (err) {
    next(err);
  }
});
// Update a movie for logged-in users
router.post('/movies/edit/:id', requireLogin, async function(req, res, next) {
  try {
    const movie = await Title.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      genre: req.body.genre,
      platform: req.body.platform,
      year: req.body.year,
      rating: req.body.rating
    }, { runValidators: true });

    if (!movie) {
      return res.status(404).send('Movie not found');
    }

    res.redirect('/');
  } catch (err) {
    next(err);
  }
});
// Delete a movie for logged-in users
router.post('/movies/delete/:id', requireLogin, async function(req, res, next) {
  try {
    const movie = await Title.findByIdAndDelete(req.params.id);

    if (!movie) {
      return res.status(404).send('Movie not found');
    }

    res.redirect('/');
  } catch (err) {
    next(err);
  }
});
module.exports = router;