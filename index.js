require('dotenv').config();

const express = require('express');
const axios = require('axios');

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 4000;


// HOME ROUTE
app.get('/', (req, res) => {
    res.json({
        project: 'Currency Converter API',
        status: 'running'
    });
});


// TEST ROUTE
app.get('/test', (req, res) => {
    res.send('API working');
});


// CURRENCY CONVERTER ROUTE
app.post('/convert/currency', async(req, res) => {

    console.log("Currency route hit");
    console.log(req.body);

    const { from, to, amount } = req.body;

    if (!from || !to || !amount) {
        return res.status(400).json({
            error: 'Provide from, to and amount'
        });
    }

    try {

        const response = await axios.get(
            `https://api.frankfurter.app/latest?amount=${amount}&from=${from.toUpperCase()}&to=${to.toUpperCase()}`
        );

        res.json({
            success: true,
            from,
            to,
            amount,
            converted: response.data.rates[to.toUpperCase()]
        });

    } catch (err) {

        console.log(err.message);

        res.status(500).json({
            error: 'Currency conversion failed',
            detail: err.message
        });
    }
});


// START SERVER
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});