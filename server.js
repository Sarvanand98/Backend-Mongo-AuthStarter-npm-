const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const auth = require('./index');
const cors = require('cors');

mongoose.connect('mongodb://localhost:27017/mydb1');

const app = express();

app.use(express.json());
app.use(cookieParser());
// app.use(cors({
//   origin:,
// }))


app.post('/signup', auth.signup);
app.post('/login', auth.login);
app.post('/logout', auth.logout);
app.get('/profile', auth.requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.listen(3000, () => console.log('Server running on port 3000'));