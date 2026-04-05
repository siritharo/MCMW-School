/* ============================================================
   js/main.js — App Entry Point
   รวม init ของทุก module ไว้ที่นี่
   ============================================================ */

import { initChat }    from './chat.js';
import { initSummary } from './summary.js';

document.addEventListener('DOMContentLoaded', () => {
    initChat();
    initSummary();
    initMobileMenu();
});

/** Toggle Mobile Navigation Menu */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // ปิด menu เมื่อคลิก link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}
