/* ============================================================
   js/api.js — Anthropic Claude API Helper
   ============================================================
   แก้ไข API_KEY และ MODEL ที่นี่เพียงจุดเดียว
   ============================================================ */

const API_KEY = "iamporkaliver";   // ← ใส่ API Key ที่นี่
const MODEL   = "claude-sonnet-4-20250514";
const API_URL = "https://api.anthropic.com/v1/messages";

/**
 * เรียก Claude API พร้อม Exponential Backoff
 * @param {string} userPrompt   - คำถามจากผู้ใช้
 * @param {string} systemPrompt - System instruction สำหรับ AI
 * @param {number} maxRetries   - จำนวนครั้งที่ retry สูงสุด (default: 3)
 * @returns {Promise<string>}   - ข้อความตอบกลับจาก AI
 */
export async function callClaude(userPrompt, systemPrompt = "", maxRetries = 3) {
    const payload = {
        model: MODEL,
        max_tokens: 1000,
        system: systemPrompt,
        messages: [
            { role: "user", content: userPrompt }
        ]
    };

    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": API_KEY,
                    "anthropic-version": "2023-06-01",
                    "anthropic-dangerous-direct-browser-access": "true"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errBody = await response.json().catch(() => ({}));
                throw new Error(`HTTP ${response.status}: ${errBody?.error?.message || 'Unknown error'}`);
            }

            const data = await response.json();
            return data.content?.[0]?.text ?? "";

        } catch (error) {
            const isLast = attempt === maxRetries - 1;
            if (isLast) throw error;

            // Exponential backoff: 1s, 2s, 4s …
            const delay = Math.pow(2, attempt) * 1000;
            console.warn(`[API] Attempt ${attempt + 1} failed. Retrying in ${delay}ms…`, error.message);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}
