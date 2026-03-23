const express = require('express');
const axios = require('axios'); // REQUIRED
let books = require("./booksdb.js");

const public_users = express.Router();

// Get all books using async/await
public_users.get('/', async function (req, res) {
    try {
        const response = await axios.get('http://localhost:5000/');
        return res.status(200).json(response.data);
    } catch (err) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

// Get book by ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    const isbn = req.params.isbn;
    try {
        const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
        return res.status(200).json(response.data);
    } catch (err) {
        return res.status(500).json({ message: "Error fetching ISBN" });
    }
});

// Get book by author
public_users.get('/author/:author', async function (req, res) {
    const author = req.params.author;
    try {
        const response = await axios.get(`http://localhost:5000/author/${author}`);
        return res.status(200).json(response.data);
    } catch (err) {
        return res.status(500).json({ message: "Error fetching author" });
    }
});

// Get book by title
public_users.get('/title/:title', async function (req, res) {
    const title = req.params.title;
    try {
        const response = await axios.get(`http://localhost:5000/title/${title}`);
        return res.status(200).json(response.data);
    } catch (err) {
        return res.status(500).json({ message: "Error fetching title" });
    }
});

// Get book review
public_users.get('/review/:isbn', async function (req, res) {
    const isbn = req.params.isbn;
    try {
        const response = await axios.get(`http://localhost:5000/review/${isbn}`);
        return res.status(200).json(response.data);
    } catch (err) {
        return res.status(500).json({ message: "Error fetching review" });
    }
});

module.exports.general = public_users;