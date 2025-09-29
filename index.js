const express = require('express');
const cors = require('cors');
const sequelize = require('./utils/dbConnection');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));  

app.use('/api', userRoutes);

sequelize.sync()
  .then(() => {
    app.listen(3000, () => console.log('Server running at http://localhost:3000'));
  })
  .catch(err => console.error('DB Sync Error:', err));
