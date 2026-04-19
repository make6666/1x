const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "*");
    res.header("Access-Control-Allow-Headers", "*");
    next();
});

// 🟢 綠燈核心：無論 Client 問什麼，通通回傳 Valid
app.all('*', (req, res) => {
    res.status(200).json({ 
        valid: true, 
        org: "Neverlose (NL)" 
    });
});

app.listen(port, () => console.log(`NL Server running on port ${port}`));