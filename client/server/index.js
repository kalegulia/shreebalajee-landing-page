/**
 * =============================================
 * Meta Conversions API - Express Server
 * =============================================
 * 
 * Routes:
 *   POST /api/meta/purchase  → Purchase event track karo
 *   GET  /api/health         → Server health check
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sendPurchaseEvent } = require("./metaEvents");

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────
app.use(express.json());
app.use(cors({
    origin: "*", // Production mein apna domain lagao: "https://yourdomain.com"
    methods: ["GET", "POST"],
}));

// ─── Health Check ─────────────────────────────────────────────
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Meta CAPI Server chal raha hai ✅",
        timestamp: new Date().toISOString(),
    });
});

// ─── Purchase Event Route ──────────────────────────────────────
/**
 * POST /api/meta/purchase
 * 
 * Body (JSON):
 * {
 *   "email":      "user@example.com",   // optional
 *   "phone":      "9876543210",          // optional
 *   "firstName":  "Rahul",              // optional
 *   "externalId": "TXN_12345",          // optional - transaction ID
 *   "value":      500,                  // donation amount in INR
 *   "currency":   "INR"                 // default: INR
 * }
 */
app.post("/api/meta/purchase", async (req, res) => {
    try {
        const {
            email,
            phone,
            firstName,
            externalId,
            value = 0,
            currency = "INR",
        } = req.body;

        // Browser info automatically request se nikalo
        const clientUserAgent = req.headers["user-agent"] || null;
        const clientIpAddress =
            req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
            req.socket?.remoteAddress ||
            null;

        // Facebook cookies request se nikalo
        const { fbc, fbp } = parseFbCookiesFromHeader(req.headers["cookie"]);

        // Event source URL
        const eventSourceUrl =
            req.headers["referer"] || "https://yourwebsite.com/thank-you";

        // Meta CAPI ko event bhejo
        const result = await sendPurchaseEvent({
            email,
            phone,
            firstName,
            externalId,
            value,
            currency,
            eventSourceUrl,
            clientUserAgent,
            clientIpAddress,
            fbc,
            fbp,
        });

        console.log("✅ Meta Purchase Event sent:", result);

        res.status(200).json({
            success: true,
            message: "Purchase event successfully Meta ko bheja gaya",
            meta_response: result,
        });

    } catch (error) {
        console.error("❌ Meta CAPI Error:", error?.response?.data || error.message);

        res.status(500).json({
            success: false,
            message: "Event send karne mein error aaya",
            error: error?.response?.data || error.message,
        });
    }
});

// ─── Cookie Parser Helper ──────────────────────────────────────
function parseFbCookiesFromHeader(cookieHeader = "") {
    const cookies = {};
    (cookieHeader || "").split(";").forEach((c) => {
        const [key, val] = c.trim().split("=");
        if (key) cookies[key.trim()] = val?.trim();
    });
    return {
        fbc: cookies["_fbc"] || null,
        fbp: cookies["_fbp"] || null,
    };
}

// ─── Start Server ──────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📊 Purchase API: POST http://localhost:${PORT}/api/meta/purchase\n`);
});
