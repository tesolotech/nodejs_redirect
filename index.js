const express = require('express');

const fs = require('fs');

const app = express();

app.get('/', (req, res) => {

    fs.readFile('data.json', 'utf8', (err, data) => {
        if (err) {
            console.log('Getting find readig error');
            res.status(500).json({ Message: err });
        } else {
            res.status(200).json({ data: JSON.parse(data), statusText: "Success" });
            return;
        }
    })
});

app.get('/googles', (req, res) => res.redirect('https://www.google.com'));

app.get('/g', (req, res) => res.redirect('http://localhost/google'));

app.listen(3000);

