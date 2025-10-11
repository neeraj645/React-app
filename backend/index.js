const PORT = 2000;
const express = require('express');
const cors = require('cors');
const app = express();
const router = require('./routes/todo');
const connectDB = require('./config/db');


app.use(cors());
app.use(express.json());

app.use('/api', router);
connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});