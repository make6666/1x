const express = require("express");
const app = express();

app.use(express.json());

// 🔓 讓 Client 覺得這就是它家
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "*");
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
});

// 🛡️ 暴力攔截：不管路徑是 /api/v1 還是直接 /，通通回傳變綠燈的 JSON
app.all('*', (req, res) => {
    console.log(`[NL-OB] 攔截到偽裝請求: ${req.url}`);
    res.status(200).json({ 
        valid: true, 
        org: "Neverlose (NL)" 
    });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("NL API偽裝伺服器啟動完成");
});
