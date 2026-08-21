/**
 * =============================================
 * Meta Conversions API - Event Helper
 * =============================================
 * 
 * Ye file Meta CAPI ke liye helper functions contain karti hai.
 * 
 * Kya karta hai:
 * - User data ko SHA-256 se hash karta hai (Meta ki requirement)
 * - Purchase event ka payload banata hai
 * - Meta Graph API ko event send karta hai
 */

const crypto = require("crypto");
const axios = require("axios");

const PIXEL_ID = process.env.META_PIXEL_ID;
const ACCESS_TOKEN = process.env.META_ACCESS_TOKEN;
const META_API_URL = `https://graph.facebook.com/v19.0/${PIXEL_ID}/events`;

/**
 * SHA-256 hash function
 * Meta require karta hai ki email, phone, name hash ho
 * @param {string} value - Hash karne wali value
 * @returns {string} - Hashed value
 */
function hashData(value) {
    if (!value) return null;
    return crypto
        .createHash("sha256")
        .update(value.trim().toLowerCase())
        .digest("hex");
}

/**
 * Cookie se fbc aur fbp values nikalta hai
 * @param {string} cookieHeader - Request cookie header
 * @returns {{ fbc, fbp }}
 */
function parseFbCookies(cookieHeader = "") {
    const cookies = {};
    cookieHeader.split(";").forEach((c) => {
        const [key, val] = c.trim().split("=");
        if (key) cookies[key.trim()] = val?.trim();
    });
    return {
        fbc: cookies["_fbc"] || null,
        fbp: cookies["_fbp"] || null,
    };
}

/**
 * Purchase Event Meta CAPI ko send karta hai
 * 
 * @param {Object} params
 * @param {string} params.email       - User ka email (hash hoga)
 * @param {string} params.phone       - User ka phone (hash hoga)
 * @param {string} params.firstName   - User ka first name (hash hoga)
 * @param {string} params.externalId  - Unique user/transaction ID
 * @param {number} params.value       - Donation amount (INR)
 * @param {string} params.currency    - Currency code (default: INR)
 * @param {string} params.eventSourceUrl - Page URL jahan event hua
 * @param {string} params.clientUserAgent - Browser user agent
 * @param {string} params.fbc         - Facebook Click ID cookie
 * @param {string} params.fbp         - Facebook Browser ID cookie
 * @param {string} params.clientIpAddress - User ka IP address
 */
async function sendPurchaseEvent({
    email,
    phone,
    firstName,
    externalId,
    value = 0,
    currency = "INR",
    eventSourceUrl,
    clientUserAgent,
    fbc,
    fbp,
    clientIpAddress,
}) {
    const eventTime = Math.floor(Date.now() / 1000); // Unix timestamp

    // ✅ Meta CAPI Payload
    const payload = {
        data: [
            {
                event_name: "Purchase",
                event_time: eventTime,
                action_source: "website",
                event_source_url: eventSourceUrl || "https://yourwebsite.com/thank-you",

                // 👤 User Data (sensitive data hash hoti hai)
                user_data: {
                    em: hashData(email) ? [hashData(email)] : [],
                    ph: hashData(phone) ? [hashData(phone)] : [],
                    fn: hashData(firstName) ? [hashData(firstName)] : [],
                    external_id: externalId ? [hashData(externalId)] : [],
                    client_ip_address: clientIpAddress || null,
                    client_user_agent: clientUserAgent || null,
                    fbc: fbc || null,   // Facebook Click ID - hash mat karo
                    fbp: fbp || null,   // Facebook Browser ID - hash mat karo
                },

                // 💰 Purchase Details
                custom_data: {
                    currency: currency,
                    value: value.toString(),
                },
            },
        ],
        // Test event code - sirf testing ke liye, production mein remove karo
        // test_event_code: "TEST12345",
    };

    // Meta Graph API ko request bhejo
    const response = await axios.post(META_API_URL, payload, {
        params: { access_token: ACCESS_TOKEN },
        headers: { "Content-Type": "application/json" },
    });

    return response.data;
}

module.exports = { sendPurchaseEvent, hashData };
