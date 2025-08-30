# express-mongo-auth

A simple Express authentication package with MongoDB, JWT, and cookies. If your are forntend guy or beginer you can you this npm package to Start the Backend Universe..

## Install

```bash
npm install backend-mongo-authstarter
```

## Usage

```javascript in server.js (create new file)
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const auth = require('backend-mongo-authstarter');
const cors = require('cors');


mongoose.connect('mongodb://localhost:27017/mydb');

const app = express();

app.use(express.json());
app.use(cookieParser());

// Enable CORS for all origins (for development)
app.use(cors());

// Or, restrict to your frontend URL
// app.use(cors({ origin: 'http://localhost:3001' })); // Replace with your frontend URL


// Routes
app.post('/signup', auth.signup);
app.post('/login', auth.login);
app.post('/logout', auth.logout);
app.get('/profile', auth.requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.listen(3000, () => console.log('Server running'));

```
that is now your backend is good to go... for All authentication singup ,login,profile, logout....
## Configuration Options

- **jwtSecret**: Secret key for JWT signing (required).
- **cookieName**: Name for the auth cookie (default: `auth_token`).

## License

MIT