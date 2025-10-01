// Daftar anomali yang tersedia
const anomaliList = [
    "Malin Kundang", "Timun Mas", "Bawang Merah dan Bawang Putih", "Si Kancil dan Buaya"
];

// Elemen DOM
const nameInput = document.getElementById('nameInput');
const generateBtn = document.getElementById('generateBtn');
const modalOverlay = document.getElementById('modalOverlay');
const nameDisplay = document.getElementById('nameDisplay');
const anomaliResult = document.getElementById('anomaliResult');
const shareImageBtn = document.getElementById('shareImageBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const shareCanvas = document.getElementById('shareCanvas');

// Fungsi untuk generate anomali berdasarkan nama
function generateAnomali(name) {
    if (!name || name.trim() === '') {
        return null;
    }
    
    // Buat hash sederhana dari nama untuk konsistensi
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        const char = name.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    
    // Pastikan hash positif dan dalam range anomali list
    const index = Math.abs(hash) % anomaliList.length;
    return anomaliList[index];
}

// Fungsi untuk menampilkan hasil dengan modal pop-up
function showResult(name, anomali) {
    nameDisplay.textContent = `${name}`;
    anomaliResult.textContent = anomali;
    modalOverlay.style.display = 'flex';
    
    // Tambahkan efek suara (opsional)
    playSuccessSound();
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Fungsi untuk membuat gambar share
async function createShareImage(name, anomali) {
    const canvas = shareCanvas;
    const ctx = canvas.getContext('2d');
    
    // Helper function untuk rounded rectangle
    if (!ctx.roundRect) {
        ctx.roundRect = function(x, y, width, height, radius) {
            this.beginPath();
            this.moveTo(x + radius, y);
            this.lineTo(x + width - radius, y);
            this.quadraticCurveTo(x + width, y, x + width, y + radius);
            this.lineTo(x + width, y + height - radius);
            this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
            this.lineTo(x + radius, y + height);
            this.quadraticCurveTo(x, y + height, x, y + height - radius);
            this.lineTo(x, y + radius);
            this.quadraticCurveTo(x, y, x + radius, y);
            this.closePath();
        };
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background dengan pola cheerful
    // Base gradient yang lebih bright
    const gradient = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, Math.max(canvas.width, canvas.height)/2);
    gradient.addColorStop(0, '#ffeb3b');  // Bright yellow center
    gradient.addColorStop(0.3, '#ff9800'); // Orange
    gradient.addColorStop(0.6, '#e91e63'); // Pink
    gradient.addColorStop(1, '#9c27b0');   // Purple
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Tambahkan pola polka dots untuk cheerful effect
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = 0; i < 15; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radius = Math.random() * 20 + 10;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Border rainbow dengan multiple warna
    const borderGradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    borderGradient.addColorStop(0, '#ff4081');
    borderGradient.addColorStop(0.2, '#ff9800');
    borderGradient.addColorStop(0.4, '#ffeb3b');
    borderGradient.addColorStop(0.6, '#4caf50');
    borderGradient.addColorStop(0.8, '#2196f3');
    borderGradient.addColorStop(1, '#9c27b0');
    ctx.strokeStyle = borderGradient;
    ctx.lineWidth = 12;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);
    
    // Inner border putih untuk contrast
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);
    
    // Background card untuk readability
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.roundRect(40, 40, canvas.width - 80, canvas.height - 80, 20);
    ctx.fill();
    
    // Title dengan stroke untuk readability
    ctx.fillStyle = '#ff4081';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.font = 'bold 28px Comic Sans MS, cursive';
    ctx.textAlign = 'center';
    ctx.strokeText('🌟 ANOMALI TEBAK-TEBAKAN 🌟', canvas.width/2, 90);
    ctx.fillText('🌟 ANOMALI TEBAK-TEBAKAN 🌟', canvas.width/2, 90);
    
    // Name dengan background colorful
    ctx.fillStyle = '#ff9800';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.font = 'bold 22px Comic Sans MS, cursive';
    ctx.strokeText(`👤 Nama: ${name}`, canvas.width/2, 140);
    ctx.fillText(`👤 Nama: ${name}`, canvas.width/2, 140);
    
    // Anomali label
    ctx.fillStyle = '#4caf50';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.font = 'bold 18px Comic Sans MS, cursive';
    ctx.strokeText('✨ Anomali kamu adalah: ✨', canvas.width/2, 180);
    ctx.fillText('✨ Anomali kamu adalah: ✨', canvas.width/2, 180);
    
    // Background untuk anomali result
    ctx.fillStyle = 'rgba(156, 39, 176, 0.2)';
    ctx.roundRect(60, 200, canvas.width - 120, 100, 15);
    ctx.fill();
    
    // Border untuk anomali box
    ctx.strokeStyle = '#9c27b0';
    ctx.lineWidth = 3;
    ctx.roundRect(60, 200, canvas.width - 120, 100, 15);
    ctx.stroke();
    
    // Anomali result dengan multiple colors
    ctx.fillStyle = '#9c27b0';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.font = 'bold 32px Comic Sans MS, cursive';
    
    // Word wrap for long anomali names
    const words = anomali.split(' ');
    let line = '';
    let y = 240;
    const lineHeight = 40;
    
    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > canvas.width - 140 && i > 0) {
            ctx.strokeText(line, canvas.width/2, y);
            ctx.fillText(line, canvas.width/2, y);
            line = words[i] + ' ';
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.strokeText(line, canvas.width/2, y);
    ctx.fillText(line, canvas.width/2, y);
    
    // Decorative elements yang lebih banyak dan colorful
    const emojis = ['🎈', '🎊', '⭐', '🌈', '🎉', '💫', '🎁', '🍭', '🦄', '🌟'];
    const colors = ['#ff4081', '#ff9800', '#ffeb3b', '#4caf50', '#2196f3', '#9c27b0'];
    
    // Dekorasi di sekitar
    ctx.font = '25px Arial';
    for (let i = 0; i < 12; i++) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        ctx.fillStyle = color;
        
        if (i < 6) {
            // Sisi kiri
            ctx.fillText(emoji, 20 + (i * 5), 80 + (i * 40));
        } else {
            // Sisi kanan
            ctx.fillText(emoji, canvas.width - 40 - ((i-6) * 5), 80 + ((i-6) * 40));
        }
    }
    
    // Tambahkan confetti effect
    ctx.font = '15px Arial';
    const confetti = ['🎉', '🎊', '✨', '💫', '⭐'];
    for (let i = 0; i < 8; i++) {
        const conf = confetti[Math.floor(Math.random() * confetti.length)];
        const x = 80 + Math.random() * (canvas.width - 160);
        const y = 320 + Math.random() * 50;
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.fillText(conf, x, y);
    }
    
    // Website credit dengan background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.roundRect(canvas.width/2 - 150, canvas.height - 50, 300, 30, 15);
    ctx.fill();
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Comic Sans MS, cursive';
    ctx.fillText('🌐 Coba juga di Anomali Tebak-Tebakan! 🌐', canvas.width/2, canvas.height - 30);
    
    return canvas;
}

// Fungsi untuk download atau share gambar
async function shareImage() {
    const name = nameInput.value.trim();
    const anomali = anomaliResult.textContent;
    
    try {
        const canvas = await createShareImage(name, anomali);
        
        // Convert canvas to blob
        canvas.toBlob(async (blob) => {
            const file = new File([blob], `anomali-${name.replace(/\s+/g, '-')}.png`, { type: 'image/png' });
            
            // Try Web Share API first (mobile)
            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({
                        title: 'Anomali Tebak-Tebakan',
                        text: `Anomali saya adalah "${anomali}"!`,
                        files: [file]
                    });
                    showNotification('📱 Gambar berhasil dibagikan!');
                } catch (error) {
                    console.log('Share failed:', error);
                    downloadImage(canvas, name);
                }
            } else {
                // Fallback: download image
                downloadImage(canvas, name);
            }
        }, 'image/png');
        
    } catch (error) {
        console.error('Error creating image:', error);
        showNotification('❗ Gagal membuat gambar. Coba lagi!');
    }
}

// Fungsi untuk download gambar
function downloadImage(canvas, name) {
    const link = document.createElement('a');
    link.download = `anomali-${name.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL();
    link.click();
    showNotification('📥 Gambar berhasil didownload!');
}

// Fungsi untuk memainkan suara sukses (menggunakan Web Audio API)
function playSuccessSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
        console.log('Audio tidak dapat diputar:', error);
    }
}

// Fungsi untuk mereset game
function resetGame() {
    nameInput.value = '';
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
    nameInput.focus();
}

// Fungsi untuk menutup modal
function closeModal() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fungsi untuk berbagi hasil (legacy - tidak digunakan lagi)
function shareResult() {
    const name = nameInput.value.trim();
    const anomali = anomaliResult.textContent;
    const shareText = `🎮 Halo! Nama saya ${name} dan anomali saya adalah "${anomali}"! Coba tebak anomali kamu di Anomali Tebak-Tebakan! 🌟`;
    
    if (navigator.share) {
        // Gunakan Web Share API jika tersedia (mobile)
        navigator.share({
            title: 'Anomali Tebak-Tebakan',
            text: shareText,
            url: window.location.href
        }).catch(error => {
            console.log('Sharing failed:', error);
            fallbackShare(shareText);
        });
    } else {
        fallbackShare(shareText);
    }
}

// Fungsi backup untuk sharing
function fallbackShare(text) {
    // Copy ke clipboard
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('📋 Hasil telah disalin ke clipboard!');
        }).catch(() => {
            showShareModal(text);
        });
    } else {
        showShareModal(text);
    }
}

// Fungsi untuk menampilkan modal share
function showShareModal(text) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        font-family: 'Comic Neue', cursive;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 20px;
        max-width: 90%;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    `;
    
    content.innerHTML = `
        <h3 style="color: #ff6b6b; margin-bottom: 20px;">📱 Bagikan Hasil Kamu!</h3>
        <textarea readonly style="width: 100%; height: 100px; padding: 10px; border: 2px solid #4ecdc4; border-radius: 10px; font-family: inherit; resize: none;">${text}</textarea>
        <br><br>
        <button onclick="this.parentElement.parentElement.remove()" style="background: #ff6b6b; color: white; border: none; padding: 10px 20px; border-radius: 15px; cursor: pointer; font-family: inherit; font-weight: bold;">✅ Tutup</button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Pilih teks di textarea
    const textarea = content.querySelector('textarea');
    textarea.select();
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4ecdc4;
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        font-family: 'Comic Neue', cursive;
        font-weight: bold;
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Event listeners
generateBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    
    if (!name) {
        showNotification('❗ Yuk, masukkan nama kamu dulu!');
        nameInput.focus();
        return;
    }
    
    const anomali = generateAnomali(name);
    if (anomali) {
        showResult(name, anomali);
    }
});

// Enter key untuk generate
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateBtn.click();
    }
});

// Modal event listeners
shareImageBtn.addEventListener('click', shareImage);
playAgainBtn.addEventListener('click', resetGame);
closeModalBtn.addEventListener('click', closeModal);

// Close modal when clicking overlay
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
        closeModal();
    }
});

// Auto focus pada input saat halaman dimuat
window.addEventListener('load', () => {
    nameInput.focus();
});

// Tambahkan CSS untuk animasi notifikasi
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        showNotification('🎉 Konami Code activated! Super Anomali Mode! 🎉');
        document.body.style.animation = 'rainbow 1s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        konamiCode = [];
    }
});

console.log('🎮 Anomali Tebak-Tebakan siap dimainkan! 🎈');
console.log('💡 Tips: Coba masukkan nama yang berbeda untuk anomali yang berbeda!');
console.log('🎁 Easter egg: Coba ketik Konami Code! ↑↑↓↓←→←→BA');
