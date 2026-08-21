const crypto = require("crypto");
const axios = require("axios");

const PIXEL_ID = process.env.META_PIXEL_ID;
const ACCESS_TOKEN = process.env.META_ACCESS_TOKEN;
const META_API_URL = `https://graph.facebook.com/v19.0/${PIXEL_ID}/events`;

function hashData(value) {
    if (!value) return null;
    return crypto.createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

async function sendPurchaseEvent({
    email, phone, firstName, lastName, city, state, zip,
    externalId, value = 0, currency = "INR",
    eventSourceUrl, clientUserAgent, fbc, fbp, clientIpAddress,
}) {
    const payload = {
        data: [{
            event_name: "Purchase",
            event_time: Math.floor(Date.now() / 1000),
            action_source: "website",
            event_source_url: eventSourceUrl || "https://shreebalajee.net/thank-you",
            user_data: {
                em:                  hashData(email)      ? [hashData(email)]      : [],
                ph:                  hashData(phone)      ? [hashData(phone)]      : [],
                fn:                  hashData(firstName)  ? [hashData(firstName)]  : [],
                ln:                  hashData(lastName)   ? [hashData(lastName)]   : [],
                ct:                  hashData(city)       ? [hashData(city)]       : [],
                st:                  hashData(state)      ? [hashData(state)]      : [],
                zp:                  hashData(zip)        ? [hashData(zip)]        : [],
                external_id:         externalId           ? [hashData(externalId)] : [],
                client_ip_address:   clientIpAddress      || null,
                client_user_agent:   clientUserAgent      || null,
                fbc:                 fbc                  || null,
                fbp:                 fbp                  || null,
            },
            custom_data: {
                currency,
                value: value.toString(),
            },
        }],
    };

    const response = await axios.post(META_API_URL, payload, {
        params: { access_token: ACCESS_TOKEN },
        headers: { "Content-Type": "application/json" },
    });

    return response.data;
}

module.exports = { sendPurchaseEvent, hashData };
