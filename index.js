const express = require('express'); const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express(); app.use(express.json()); app.use(express.static('public'));

const OPENAI_KEY = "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";

// 💬 CHAT app.post('/chat', async (req, res) => { const { message } = req.body;
const r = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { 'Authorization': Bearer ${OPENAI_KEY}, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: "gpt-4o-mini", messages: [ { role: "system", content: "Отвечай кратко и на языке пользователя" }, { role: "user", content: message } ] }) });

const data = await r.json(); res.json({ reply: data.choices?.[0]?.message?.content }); });

// 🔊 TTS app.post('/tts', async (req, res) => { const { text } = req.body;

const r = await fetch('https://api.openai.com/v1/audio/speech', { method: 'POST', headers: { 'Authorization': Bearer ${OPENAI_KEY}, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: "alloy", input: text }) });

const buffer = await r.arrayBuffer(); res.set('Content-Type', 'audio/mpeg'); res.send(Buffer.from(buffer)); });

app.listen(3000);

