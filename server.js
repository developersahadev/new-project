const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/update-number', (req, res) => {
    const newNumber = req.body.whatsappNumber;
    if (!newNumber) return res.status(400).send("Invalid number");

    const filePath = path.join(__dirname, 'public', 'number.json');
    fs.writeFileSync(filePath, JSON.stringify({ whatsappNumber: newNumber }, null, 2));

    res.send("WhatsApp number updated successfully!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
