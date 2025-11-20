require('dotenv').config();
console.log('ENV Variables:', process.env);

const PORT = process.env.PORT || 5000;

const express = require('express');

const middlewareLogReques = require('./middleware/logs');

const usersRoutes = require('./routes/users.js');

const app = express();

app.use(middlewareLogReques);
app.use(express.json());

app.use('/users', usersRoutes);

app.listen(PORT, () => {
  console.log(`Server berhasil running di port ${PORT}`);
})