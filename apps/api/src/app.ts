import express from 'express';
import { testMessage } from '@travel-together/shared';

const app = express();
const port = 3001;

app.get('/', (req, res) => {
    res.json({
        status: 'API Funcțional',
        mesajShared: testMessage
    });
});

app.listen(port, () => {
    console.log(`🚀 Serverul API rulează pe http://localhost:${port}`);
});