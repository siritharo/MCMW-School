/* ============================================================
   js/chat.js — AI Chat Widget Logic
   ============================================================ */

import { callClaude } from './api.js';

const SYSTEM_PROMPT = `คุณคือ 'AI ผู้ช่วยสอนธรรมะ' ของสำนักศาสนศึกษาวัดมัชฌิมาวาส
มีหน้าที่ตอบคำถามเกี่ยวกับบทเรียนนักธรรม บาลี และหลักธรรมทั่วไป
ใช้ถ้อยคำสุภาพแบบทางวัด เช่น ลงท้ายด้วย 'เจริญพร' หรือ 'ขอเจริญพร'`;

export function initChat() {
    const chatWindow  = document.getElementById('ai-chat-window');
    const chatToggle  = document.getElementById('ai-chat-toggle');
    const chatInput   = document.getElementById('ai-input');
    const chatSend    = document.getElementById('ai-send');

    function toggleChat() {
        const isOpen = chatWindow.style.display === 'flex';
        chatWindow.style.display = isOpen ? 'none' : 'flex';
    }

    async function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage(text, 'user');
        chatInput.value = '';

        const botDiv = appendMessage('กำลังพิจารณาคำตอบ...', 'bot');

        try {
            const result = await callClaude(text, SYSTEM_PROMPT);
            botDiv.innerText = result || 'ขออภัย อาตมาไม่สามารถหาคำตอบได้ในขณะนี้';
        } catch {
            botDiv.innerText = 'ขออภัย เกิดข้อผิดพลาดทางระบบ กรุณาลองใหม่ภายหลัง';
        }

        scrollToBottom();
    }

    function appendMessage(text, role) {
        const chatMessages = document.getElementById('ai-messages');
        const div = document.createElement('div');
        div.className = `ai-msg ai-msg-${role === 'user' ? 'user' : 'bot'}`;
        div.innerText = text;
        chatMessages.appendChild(div);
        scrollToBottom();
        return div;
    }

    function scrollToBottom() {
        const chatMessages = document.getElementById('ai-messages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Event Listeners
    chatToggle.addEventListener('click', toggleChat);
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

    // Close button inside chat header
    document.getElementById('ai-chat-close')?.addEventListener('click', toggleChat);
}
