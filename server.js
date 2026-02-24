// Import express module
const express = require('express');

// Create express app
const app = express();

// Fixed port number
const PORT = 3000;

// Middleware to parse form data (POST request)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (HTML, CSS)
app.use(express.static('public'));

// Home route
app.get('/', (req, res) => {
    res.send('<h2>Welcome to Simple Login API</h2>');
});

// Login API
app.post('/login', (req, res) => {

    // Get username & password from request body
    const { username, password } = req.body;

    // Hardcoded credentials
    const validUser = "admin";
    const validPass = "12345";

    // Validation
    if (username === validUser && password === validPass) {
        res.json({
            success: true,
            message: "Login successful"
        });
    } else {
        res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});