const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Sunucunun çalıştığını kontrol etmek için ana sayfa
app.get('/', (req, res) => {
    res.send('AI Studio Backend 7/24 Çalışıyor!');
});

// Kling AI Video Oluşturma
app.post('/api/video/create', async (req, res) => {
    try {
        const { apiKey, prompt, duration, mode } = req.body;
        const response = await fetch('https://api.klingai.com/v1/videos/text2video', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model_name: 'kling-v1',
                prompt: prompt,
                duration: duration || '5',
                mode: mode || 'std'
            })
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Video Durum Kontrolü
app.get('/api/video/status/:taskId', async (req, res) => {
    try {
        const { taskId } = req.params;
        const apiKey = req.headers.authorization;
        const response = await fetch(`https://api.klingai.com/v1/videos/text2video/${taskId}`, {
            headers: { 'Authorization': apiKey }
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Render kendi port numarasını otomatik verir
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor`);
});