const axios = require('axios');

const API_BASE_URL = process.env.API_BASE_URL;
const API_ADMIN_EMAIL = process.env.API_ADMIN_EMAIL;
const API_ADMIN_PASSWORD = process.env.API_ADMIN_PASSWORD;

async function authenticate() {
    try {
        const res = await axios.put(`${API_BASE_URL}/api/v1/auth/admin/login`, {
            email: API_ADMIN_EMAIL,
            password: API_ADMIN_PASSWORD
        });
        return res.headers['set-cookie'][0];
    } catch (error) {
        console.error('Authentication failed:', error.message);
        throw error;
    }
}

async function getExpiringSubscriptions(cookie) {
    const res = await axios.get(`${API_BASE_URL}/api/v1/admin/subscriptions/expiring-soon`, {
        headers: { Cookie: cookie }
    });
    return res.data;
}

async function sendExpirationEmail(cookie, user_id, title_id, subscription_id) {
    return await axios.post(`${API_BASE_URL}/api/v1/admin/send-expiring-soon-email`, 
    { user_id, title_id, subscription_id }, 
    { headers: { Cookie: cookie } });
}

module.exports = { authenticate, getExpiringSubscriptions, sendExpirationEmail };