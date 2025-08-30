const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('./userModel');

const config = {
    jwtSecret: 'defaultsecret',
    cookieName: 'auth_token'
};

async function signup(req, res) {
    const { email, password, fullName } = req.body;
    if (!email || !password || !fullName) {
        return res.status(400).json({ message: 'Email, password, and fullName required.' });
    }
    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be 6 characters" })

    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered.' });
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const user = new User({ email, password: hashed, fullName });
    await user.save();
    const token = jwt.sign({ userId: user._id }, config.jwtSecret, { expiresIn: '1h' });
    res.cookie(config.cookieName, token, { httpOnly: true, secure: false });
    res.status(201).json({ message: 'User created!' });
}

async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "All field are Required" })
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials.' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials.' });

    const token = jwt.sign({ userId: user._id }, config.jwtSecret, { expiresIn: '1h' });
    res.cookie(config.cookieName, token, { httpOnly: true, secure: false }); 
    res.json({ message: 'Login successful!' });
}

function logout(req, res) {
    res.clearCookie(config.cookieName);
    res.clearCookie(config.cookieName);
    res.json({ message: 'Logged out.' });
}

module.exports = { signup, login, logout, config };