// Login Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (email && password) {
                // Simulate login
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                showNotification('Login berhasil! Mengalihkan...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            }
        });
    }

    // Laporan Form Handler
    const laporanForm = document.getElementById('laporanForm');
    if (laporanForm) {
        laporanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const kategori = document.getElementById('kategori').value;
            const lokasi = document.getElementById('lokasi').value;
            const deskripsi = document.getElementById('deskripsi').value;
            
            if (kategori && lokasi && deskripsi) {
                showNotification('Laporan berhasil dikirim!', 'success');
                setTimeout(() => {
                    window.location.href = 'laporan-saya.html';
                }, 1000);
            } else {
                showNotification('Mohon lengkapi semua field yang diperlukan!', 'error');
            }
        });
    }

    // Profil Form Handler
    const profilForm = document.getElementById('profilForm');
    if (profilForm) {
        profilForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Profil berhasil diperbarui!', 'success');
        });
    }

    // Password Form Handler
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const passwordLama = document.getElementById('passwordLama').value;
            const passwordBaru = document.getElementById('passwordBaru').value;
            const konfirmasi = document.getElementById('konfirmasiPassword').value;
            
            if (passwordBaru !== konfirmasi) {
                showNotification('Password baru dan konfirmasi tidak cocok!', 'error');
                return;
            }
            
            if (passwordLama && passwordBaru && konfirmasi) {
                showNotification('Password berhasil diubah!', 'success');
                passwordForm.reset();
            }
        });
    }

    // File Upload Handler
    const fileInput = document.getElementById('file');
    if (fileInput) {
        const uploadArea = fileInput.parentElement;
        
        uploadArea.addEventListener('click', function() {
            fileInput.click();
        });

        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                showNotification(`File "${file.name}" berhasil dipilih`, 'success');
            }
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            uploadArea.classList.add('border-blue-500', 'bg-blue-50');
        });

        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            uploadArea.classList.remove('border-blue-500', 'bg-blue-50');
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            uploadArea.classList.remove('border-blue-500', 'bg-blue-50');
            const file = e.dataTransfer.files[0];
            if (file) {
                fileInput.files = e.dataTransfer.files;
                showNotification(`File "${file.name}" berhasil dipilih`, 'success');
            }
        });
    }
});

// Logout Function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    showNotification('Logout berhasil!', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Filter Reports Function
let currentFilter = 'semua';

function filterReports(status) {
    currentFilter = status;
    const reports = document.querySelectorAll('.report-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === status) {
            btn.classList.add('active');
        }
    });
    
    // Filter reports
    reports.forEach(report => {
        if (status === 'semua') {
            report.classList.remove('hidden');
        } else {
            if (report.dataset.status === status) {
                report.classList.remove('hidden');
            } else {
                report.classList.add('hidden');
            }
        }
    });
}

// Toggle Accordion Function
function toggleAccordion(index) {
    const content = document.getElementById(`content-${index}`);
    const icon = document.getElementById(`icon-${index}`);
    
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
    } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    }
}

// Notification Function
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl animate-fade-in';
    
    // Set color based on type
    if (type === 'success') {
        notification.classList.add('bg-green-500', 'text-white');
    } else if (type === 'error') {
        notification.classList.add('bg-red-500', 'text-white');
    } else {
        notification.classList.add('bg-blue-500', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center gap-3">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${type === 'success' ? 
                    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>' :
                    type === 'error' ?
                    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>' :
                    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>'
                }
            </svg>
            <span class="font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Check login status
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!isLoggedIn && currentPage !== 'login.html' && currentPage !== '') {
        window.location.href = 'login.html';
    }
    
    if (isLoggedIn && currentPage === 'login.html') {
        window.location.href = 'index.html';
    }
}

// Run auth check on page load
if (window.location.pathname !== '/login.html') {
    // Uncomment the line below if you want to enforce authentication
    // checkAuth();
}