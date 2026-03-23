const express = require('express');
let books = require("./booksdb.js");

const public_users = express.Router();

// Get all books
public_users.get('/', async function (req, res) {
    return res.status(200).json(books);
});

// Get by ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn]);
});

// Get by Author
public_users.get('/author/:author', async function (req, res) {
    const author = req.params.author;

    let filtered = Object.values(books).filter(
        (book) => book.author === author
    );

    return res.status(200).json(filtered);
});

// Get by Title
public_users.get('/title/:title', async function (req, res) {
    const title = req.params.title;

    let filtered = Object.values(books).filter(
        (book) => book.title === title
    );

    return res.status(200).json(filtered);
});

// Get review
public_users.get('/review/:isbn', async function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn].reviews);
});

module.exports.general = public_users;