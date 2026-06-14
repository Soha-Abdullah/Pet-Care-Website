// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

// Your web app's Firebase configuration integrated
const firebaseConfig = {
    apiKey: "AIzaSyDiGbaxrqJ8JEm9NGo1FWVHY4xh0iQayy8",
    authDomain: "pet-care-website-cb208.firebaseapp.com",
    projectId: "pet-care-website-cb208",
    storageBucket: "pet-care-website-cb208.firebasestorage.app",
    messagingSenderId: "217042078524",
    appId: "1:217042078524:web:da3e8638562c511a1c6c39"
};

// Initialize Firebase & Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Core Bootstrap Configuration on DOM Content Ready
document.addEventListener("DOMContentLoaded", () => {
    initSparkles();
    setupTabListeners();
    setupFormHandlers();
});

// ==========================================
// 1. TRUE MODULAR TAB SWITCHING METHOD
// ==========================================
function showSection(sectionId) {
    const sections = document.querySelectorAll('.tab-content');
    sections.forEach(sec => sec.classList.remove('active-content'));

    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active-tab'));

    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add('active-content');
        window.scrollTo(0, 0); // Force instant top-view snap
    }

    const targetBtn = document.getElementById(`nav-${sectionId}`);
    if (targetBtn) {
        targetBtn.classList.add('active-tab');
    }
}

// Attach safe event tracking hooks to DOM nodes directly
function setupTabListeners() {
    const tabs = ['home', 'about', 'services', 'adoption', 'appointment', 'testimonials', 'team', 'contact'];
    tabs.forEach(tab => {
        const btn = document.getElementById(`nav-${tab}`);
        if (btn) btn.addEventListener('click', () => showSection(tab));
    });

    // Branding Logo click binding
    const logo = document.getElementById('brand-logo');
    if (logo) logo.addEventListener('click', () => showSection('home'));

    // Hero Call-to-Actions redirections
    const heroAdopt = document.getElementById('hero-adopt-btn');
    if (heroAdopt) heroAdopt.addEventListener('click', () => showSection('adoption'));

    const heroBook = document.getElementById('hero-book-btn');
    if (heroBook) heroBook.addEventListener('click', () => showSection('appointment'));

    // Adoption Redirects
    const adoptRedirects = document.querySelectorAll('.adopt-redirect-btn');
    adoptRedirects.forEach(btn => btn.addEventListener('click', () => showSection('appointment')));

    // Footer Redirection Links bindings
    ['home', 'about', 'services', 'contact'].forEach(tab => {
        const footBtn = document.getElementById(`footer-btn-${tab}`);
        if (footBtn) footBtn.addEventListener('click', () => showSection(tab));
    });

    // Audio Trigger Integration node binding
    const musicBtn = document.getElementById('musicBtn');
    if (musicBtn) musicBtn.addEventListener('click', toggleMusic);
}

// ==========================================
// 2. INTERACTIVE MUSIC AUDIO SYSTEM
// ==========================================
function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const btn = document.getElementById('musicBtn');
    if (!music || !btn) return;

    if (music.paused) {
        music.play().catch(() => console.log("Modular driver pipeline requires interaction kickstart."));
        btn.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
        btn.classList.replace('from-indigo-600', 'from-rose-500');
        btn.classList.replace('to-purple-600', 'to-red-500');
    } else {
        music.pause();
        btn.innerHTML = '<i class="fas fa-music"></i> Play Music';
        btn.classList.replace('from-rose-500', 'from-indigo-600');
        btn.classList.replace('to-red-500', 'to-purple-600');
    }
}

// ==========================================
// 3. GENERATING DEEP INTERACTIVE SPARKLES
// ==========================================
function initSparkles() {
    const container = document.getElementById('sparkle-container');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        const size = Math.random() * 5 + 3;
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(sparkle);
    }
}

// ==========================================
// 4. SECURE FIRESTORE DATA WRITER LOGIC
// ==========================================
function setupFormHandlers() {
    // Appointment Submission Data Layer
    const aptForm = document.getElementById('firestoreAppointmentForm');
    if (aptForm) {
        aptForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                fullName: document.getElementById('aptName').value,
                email: document.getElementById('aptEmail').value,
                phone: document.getElementById('aptPhone').value,
                petName: document.getElementById('aptPetName').value || 'N/A',
                petType: document.getElementById('aptPetType').value,
                bookingDate: document.getElementById('aptDate').value,
                message: document.getElementById('aptMessage').value || '',
                timestamp: new Date().toISOString()
            };

            try {
                await addDoc(collection(db, 'appointments'), data);
                alert("✨ Success! Data securely logged inside Cloud Firestore.");
                aptForm.reset();
            } catch (err) {
                console.error("Firestore Registry Fail: ", err);
                alert("Firestore Error: " + err.message);
            }
        });
    }

    // Contact Submission Message Layer
    const contactForm = document.getElementById('firestoreContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                fullName: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                message: document.getElementById('contactMessage').value,
                timestamp: new Date().toISOString()
            };

            try {
                await addDoc(collection(db, 'contactMessages'), data);
                alert("✨ Success! Message dispatched directly into Cloud Firestore.");
                contactForm.reset();
            } catch (err) {
                console.error("Firestore Contact Fail: ", err);
                alert("Firestore Error: " + err.message);
            }
        });
    }
}