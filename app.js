/**
 * APP.JS
 * Logika utama PWA: Service Worker, SPA, Notifikasi, dan Offline Detection.
 */

// --- 1. PENDAFTARAN SERVICE WORKER ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('SW Terdaftar:', reg))
            .catch(err => console.error('SW Gagal:', err));
    });
}

// --- 2. DETEKSI OFFLINE/ONLINE ---
window.addEventListener('load', () => {
    const statusBanner = document.getElementById('offline-status');
    if (!statusBanner) return;

    function updateOnlineStatus() {
        if (navigator.onLine) {
            statusBanner.classList.remove('offline-active');
            statusBanner.style.display = 'none';
        } else {
            statusBanner.style.display = 'block';
            statusBanner.classList.add('offline-active');
        }
    }

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();
});

// --- 3. LOGIKA NOTIFIKASI ---
function showNotification() {
    if (!("Notification" in window)) {
        alert("Browser tidak support notifikasi."); 
        return;
    }
    
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            navigator.serviceWorker.ready.then(reg => {
                reg.showNotification("PWA Hijau", {
                    body: "Halo! Notifikasi berhasil muncul.", 
                    icon: "images/icons/icon-192x192.png",
                    vibrate: [200, 100, 200],
                    tag: "pwa-notif-final"
                });
            });
        } else {
            alert("Izin notifikasi ditolak. Mohon izinkan lewat pengaturan ikon gembok di URL bar.");
        }
    });
}

// --- 4. LOGIKA SPA (Ganti Halaman) ---
function switchPage(pageName) {
    const homeSection = document.getElementById('section-home');
    const aboutSection = document.getElementById('section-about');
    const navHome = document.getElementById('nav-home');
    const navAbout = document.getElementById('nav-about');

    if (!homeSection || !aboutSection) return;

    if (pageName === 'home') {
        homeSection.style.display = 'block';
        aboutSection.style.display = 'none';
        navHome.classList.add('active-link');
        navAbout.classList.remove('active-link');
    } else if (pageName === 'about') {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'block';
        navAbout.classList.add('active-link');
        navHome.classList.remove('active-link');
    }
}

// --- 5. LOGIKA RESET CACHE ---
async function hardResetPWA() {
    if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) { await registration.unregister(); }
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));
        
        alert("Sistem berhasil di-reset! Halaman akan dimuat ulang.");
        window.location.reload(true);
    } else {
        window.location.reload();
    }
}