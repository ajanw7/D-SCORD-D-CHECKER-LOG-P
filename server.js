const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let logs = [];

app.post("/save-ip", async (req, res) => {
    let ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    try{
        let geo = await fetch(`http://ip-api.com/json/${ip}`);
        let data = await geo.json();

        logs.push({
            ip,
            city: data.city,
            country: data.country,
            time: new Date().toLocaleString()
        });
    }catch{
        logs.push({
            ip,
            city: "unknown",
            country: "unknown",
            time: new Date().toLocaleString()
        });
    }

    res.sendStatus(200);
});

app.get("/get-ips", (req, res) => {
    res.json(logs);
});

app.listen(process.env.PORT || 3000);