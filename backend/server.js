const express = require('express');
const cors = require('cors');

const siswaRoutes = require('./routes/siswaRoutes');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/siswa', siswaRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});