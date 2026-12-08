const express = require('express');
const app = express();
 
const bookRoute = express.Router();
let Book = require('../model/Book');
 
// Get all Books
bookRoute.route('/').get((req, res) => {
    Book.find().then((response) => {
      res.status(200).json(response);
    })
    .catch((error) => {
      console.error(`Could not get books: ${error}`);
  })
})

// Add a book
bookRoute.route('/add-book').post((req, res) => {
    Book.create(req.body).then(() => {
      console.log('Book added successfully');
      res.status(200);
    })
    .catch((error) => {
      console.error('Could not save book: ${error}');
      res.status(500).json({ error: 'Could not save book' });
    })
})

// Get a book for editing
bookRoute.route('/book/:id').get((req, res) => {
  Book.findById(req.params.id).then((book) => {
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    return res.status(200).json(book);
  })
  .catch((error) => {
    console.error(`Could not get book: ${error}`);
    res.status(500).json({ error: 'Could not get book' });
  });
});

// Update a book
bookRoute.route('/update-book/:id').put((req, res) => {
  Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).then((book) => {
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    return res.status(200).json(book);
  })
  .catch((error) => {
    console.error(`Could not update book: ${error}`);
    res.status(500).json({ error: 'Could not update book' });
  });
});

// Delete a book
bookRoute.route('/delete-book/:id').delete((req, res) => {
  console.log('Preparing to delte: ${req.params.id}');
  Book.findByIdAndDelete(req.params.id).then(() => {
    console.log('Book deleted successfully');
    res.status(200);
  })
  .catch((error) => {
    console.error('Could not delete book: ${error}');
  })
})

module.exports = bookRoute;