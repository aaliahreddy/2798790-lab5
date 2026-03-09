const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Your routes here

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

let books = [];

// GET whoami
app.get('/whoami', (req, res) => {
    res.status(200).json({
        studentNumber : "2798790"
    });

});
// GET /books
app.get('/books', (req, res) => {
    res.status(200).json(books);

});
// GET /books/:id
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if (!book){
        return res.status(404).json({
            error : "Book not found"
        });
    }
    res.status(200).json(book);

});
// POST /books
app.post('/books', (req, res)=>{
    const {id, title, details} = req.body;
    if (!id || !title){
        return res.status(404).json({
            error : "Missing required fields"
        });
    }
    const createBook = {
        id, 
        title,
        details : details || []
    };
    books.push(createBook);
    res.status(200).json(createBook);
});
// PUT /books/:id
app.put('/books/:id', (req, res) =>{
    const book = books.find(b => b.id === req.params.id);
    if (!book){
        return res.status(404).json({
            error : "Book not found"
        });
    }
    if (req.body.title){
        book.title = req.body.title;
    }
    res.status(200).json(book);
   
});
// DELETE /books/:id
app.delete('/books/:id', (req,res)=>{
    const bookID = books.findIndex(b => b.id === req.params.id);
    if (bookID === -1){
        return res.status(404).json({
            error : "Book not found"
        });
    }
    books.splice(bookID, 1);
    res.status(200).json({message : "Book deleted"});
});
// POST /books/:id/details
app.post('/books/:id/details', (req, res) => {
    const book = book.find(b => b.id === req.params.id);
    if (!book){
        return res.status(404).json({
            error : "Book not found"
        });
    }
    const {id, author, genre, publicationYear} = req.body;
    const createDetails ={
        id,
        author,
        genre,
        publicationYear
    }
    book.details.push(newDetail);
    res.status(201).json(book);
});
// DELETE /books/:id/details/:detailId
app.delete('/books/:id/details/:detailID', (req, res) => {
    const book = book.find(b => b.id === req.params.id);
    if (!book){
        return res.status(404).json({
            error : "Book or detail not found"
        });
    }
    const detailID = book.details.findIndex(d => d.id === req.params.detailID);
    if (detailID === -1){
        return res.status(404).json({
            error: "Book or detail not found"
        });
    }
    book.details.splice(detailID, 1);
    res.status(200).json({message : "Book deleted"});
});