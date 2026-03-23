const express = require('express');
let books = require("./booksdb.js");

const public_users = express.Router();

// Get all books using Promise
public_users.get('/', function (req, res) {
    new Promise((resolve, reject) => {
        resolve(books);
    }).then((data) => {
        return res.status(200).json(data);
    });
});

// Get book by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    new Promise((resolve, reject) => {
        resolve(books[isbn]);
    }).then((book) => {
        return res.status(200).json(book);
    });
});

// Get book by Author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;

    new Promise((resolve, reject) => {
        let filtered = Object.values(books).filter(
            (book) => book.author === author
        );
        resolve(filtered);
    }).then((books) => {
        return res.status(200).json(books);
    });
});

// Get book by Title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;

    new Promise((resolve, reject) => {
        let filtered = Object.values(books).filter(
            (book) => book.title === title
        );
        resolve(filtered);
    }).then((books) => {
        return res.status(200).json(books);
    });
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    new Promise((resolve, reject) => {
        resolve(books[isbn].reviews);
    }).then((reviews) => {
        return res.status(200).json(reviews);
    });
});

module.exports.general = public_users;