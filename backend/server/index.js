require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sendPurchaseEvent } = require("./metaEvents");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST"],
}));

// Health Check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Meta CAPI Server chal raha hai ✅", timestamp: new Date().toISOString() });
});

// Purchase Event
app.post("/api/meta/purchase", async (req, res) => {
    try {
        const { email, phone, firstName, lastName, city, state, zip, externalId, value = 0, currency = "INR", fbc: bodyFbc, fbp: bodyFbp } = req.body;

        const clientUserAgent = req.headers["user-agent"] || null;
        const clientIpAddress = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket?.remoteAddress || null;
        const cookieParsed = parseFbCookies(req.headers["cookie"]);
        // fbc/fbp: frontend se aaya toh use karo, warna cookie se
        const fbc = bodyFbc || cookieParsed.fbc;
        const fbp = bodyFbp || cookieParsed.fbp;
        const eventSourceUrl = req.headers["referer"] || "https://shreebalajee.net/thank-you";

        const result = await sendPurchaseEvent({
            email, phone, firstName, lastName, city, state, zip,
            externalId, value, currency, eventSourceUrl,
            clientUserAgent, clientIpAddress, fbc, fbp,
        });

        console.log("✅ Meta Purchase Event sent:", result);
        res.status(200).json({ success: true, message: "Purchase event Meta ko bheja gaya", meta_response: result });

    } catch (error) {
        console.error("❌ Meta CAPI Error:", error?.response?.data || error.message);
        res.status(500).json({ success: false, message: "Event send karne mein error aaya", error: error?.response?.data || error.message });
    }
});

function parseFbCookies(cookieHeader = "") {
    const cookies = {};
    (cookieHeader || "").split(";").forEach((c) => {
        const [key, val] = c.trim().split("=");
        if (key) cookies[key.trim()] = val?.trim();
    });
    return { fbc: cookies["_fbc"] || null, fbp: cookies["_fbp"] || null };
}

app.listen(PORT, () => {
    console.log(`\n🚀 Backend Server: http://localhost:${PORT}`);
    console.log(`📡 Health: GET  http://localhost:${PORT}/api/health`);
    console.log(`📊 Purchase: POST http://localhost:${PORT}/api/meta/purchase\n`);
});
