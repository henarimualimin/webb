const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.post('/subscribe', async (req, res) => {
    try {
        const { email, trading_type, ref } = req.body;
        const payload = { email, trading_type: trading_type || 'perps', ref };
        const headers = {
            'accept': 'application/json',
            'content-type': 'application/json',
            'origin': 'https://prime.euclidprotocol.io',
            'referer': `https://prime.euclidprotocol.io/?ref=${ref}`,
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36'
        };
        const response = await axios.post(
            'https://prime.euclidprotocol.io/api/subscribe',
            payload,
            { headers, timeout: 30000 }
        );
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else if (error.request) {
            res.status(500).json({ error: 'No response from target server' });
        } else {
            res.status(500).json({ error: error.message });
        }
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log('Join Airdrop Nation : https://t.me/airdropnationid');
});