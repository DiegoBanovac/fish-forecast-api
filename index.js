const express = require('express');
const axios = require('axios');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config(); 
const API_KEY = process.env.W_API_KEY;

const app = express();
app.use(cors()); 


app.get('/api/weather', async (req, res) => {
  const { city } = req.query;

  try {
    const response = await axios.get(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7`
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

app.get('/api/marine', async (req, res) => {
  const { city } = req.query;

  try {
    const response = await axios.get(
      `https://api.weatherapi.com/v1/marine.json?key=${API_KEY}&q=${city}`
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to fetch marine data' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
