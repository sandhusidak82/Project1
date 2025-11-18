const express = require('express');
const { Client } = require('pg');
const bodyParser = require('body-parser');
// Removed multer as it's no longer needed
const path = require('path');

// Initialize express app
const app = express();
const port = 3000;

// PostgreSQL client setup
const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 5432,
    password: 'your_password',
    database: "register"
});

con.connect().then(() => console.log("Connected to the database"));

// Set up bodyParser for parsing form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static files (like images, CSS)
app.use(express.static(__dirname));




// POST route for the registration form
app.post('/submit-form', async (req, res) => {
    const { firstname, lastname, email, phone, address, state, country, post, area } = req.body;

    try {
        const query = `
            INSERT INTO registrations (firstname, lastname, email, phone, address, state, country, post, area)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `;
        const values = [firstname, lastname, email, phone, address, state, country, post, area];

        await con.query(query, values);
        res.redirect('./thankyouregister.html'); // Redirect to Thank You page
    } catch (error) {
        console.error('Error inserting data:', error);
        res.status(500).send('Internal Server Error');
    }
});

// POST route for the donation form (removed image/file handling)
app.post('/submit-donation', async (req, res) => {
    const { donorName, email, donationAmount, message, donationType } = req.body;

    try {
        const query = `
            INSERT INTO donations (donor_name, email, donation_amount, message, donation_type)
            VALUES ($1, $2, $3, $4, $5)
        `;
        const values = [donorName, email, donationAmount, message, donationType];

        await con.query(query, values);
        res.redirect('./thankyou.html'); // Redirect to Thank You page
    } catch (error) {
        console.error('Error inserting donation data:', error);
        res.status(500).send('Internal Server Error');
    }
});


// Serve indexlogout.html from the root directory
app.get('/indexlogout.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'indexlogout.html'));
});


// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
