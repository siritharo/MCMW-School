/* ============================================================
   js/summary.js — AI Document Summary Generator
   ============================================================ */

import { callClaude } from './api.js';

const SYSTEM_PROMPT = `คุณคือผู้เชี่ยวชาญด้านการศึกษาพระปริยัติธรรมและวิชาการทางพุทธศาสนา
ประจำสำนักศาสนศึกษาวัดมัชฌิมาวาส`;

/**
 * สร้างสรุปใจความสำคัญสำหรับเอกสาร
 * @param {string} topic - ชื่อเอกสาร/วิชา
 */
export async function generateSummary(topic) {
    const resultBox   = document.getElementById('ai-summary-result');
    const contentBox  = document.getElementById('summary-content');
    const topicLabel  = document.getElementById('summary-topic');

    resultBox.classList.remove('hidden');
    if (topicLabel) topicLabel.innerText = topic;
    contentBox.innerText = 'กำลังประมวลผลด้วย AI...';

    const prompt = `ช่วยสรุปใจความสำคัญและเทคนิคการจำสำหรับวิชา "${topic}"
ของนักเรียนศาสนศึกษา (แผนกธรรม/บาลี)
โดยเน้นให้จำง่ายและเป็นภาษาที่เป็นทางการแต่เข้าใจง่าย`;

    try {
        const result = await callClaude(prompt, SYSTEM_PROMPT);
        contentBox.innerText = result || 'ไม่สามารถสรุปได้ในขณะนี้';
    } catch (error) {
        console.error('[Summary]', error);
        contentBox.innerText = 'ขออภัย เกิดข้อผิดพลาดในการประมวลผล กรุณาลองใหม่อีกครั้ง';
    }
}

/** ซ่อน result box */
export function closeSummary() {
    document.getElementById('ai-summary-result')?.classList.add('hidden');
}

/** Attach event listeners สำหรับปุ่ม AI Summary ทุกปุ่ม */
export function initSummary() {
    document.querySelectorAll('[data-summary-topic]').forEach(btn => {
        btn.addEventListener('click', () => {
            generateSummary(btn.dataset.summaryTopic);
        });
    });

    document.getElementById('summary-close')?.addEventListener('click', closeSummary);
}
