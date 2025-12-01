// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Check if user is logged in
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

// Update UI based on login status on page load
window.addEventListener('load', () => {
    updateAuthUI();
});

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('header');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.service-card, .pricing-card, .why-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Simulate form submission
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.');
        
        // Reset form
        contactForm.reset();
    });
}

// Pricing Card Click
document.querySelectorAll('.btn-pricing').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const packageName = btn.closest('.pricing-card').querySelector('h3').textContent;
        
        // Scroll to contact form
        const contactSection = document.querySelector('#contact');
        contactSection.scrollIntoView({ behavior: 'smooth' });
        
        // Optionally pre-fill the service selection
        setTimeout(() => {
            const selectElement = document.querySelector('.contact-form select');
            if (selectElement && packageName.includes('Cơ Bản')) {
                selectElement.value = 'basic';
            } else if (packageName.includes('Pro')) {
                selectElement.value = 'pro';
            } else if (packageName.includes('Enterprise')) {
                selectElement.value = 'enterprise';
            }
        }, 1000);
    });
});

// Add active state to navigation on scroll
const sections = document.querySelectorAll('section[id]');

const navHighlighter = () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
        } else {
            document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', navHighlighter);

// Counter Animation for Stats (if needed)
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== Authentication Functions ====================

// Update UI based on login status
function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    
    if (isLoggedIn && currentUser) {
        // Show user info
        authButtons.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                <span class="user-name">${currentUser.name}</span>
                <button class="btn-logout" onclick="logoutUser()">
                    <i class="fas fa-sign-out-alt"></i>
                </button>
            </div>
        `;
    } else {
        // Show login/register buttons
        authButtons.innerHTML = `
            <button class="btn-login" id="loginBtn">Đăng Nhập</button>
            <button class="btn-register" id="registerBtn">Đăng Ký</button>
        `;
        
        // Re-attach event listeners
        document.getElementById('loginBtn')?.addEventListener('click', () => {
            loginModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        document.getElementById('registerBtn')?.addEventListener('click', () => {
            registerModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
}

// Logout function
function logoutUser() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        isLoggedIn = false;
        currentUser = null;
        updateAuthUI();
        showNotification('Đã đăng xuất thành công!');
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Require Login for certain actions
document.querySelectorAll('.require-login').forEach(element => {
    element.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (!isLoggedIn) {
            showNotification('Vui lòng đăng nhập để sử dụng dịch vụ!', 'error');
            setTimeout(() => {
                loginModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }, 1000);
        } else {
            // User is logged in, proceed with action
            const packageType = element.getAttribute('data-package');
            if (packageType) {
                handlePackageSelection(packageType);
            } else {
                // For hero buttons, scroll to pricing
                const pricingSection = document.querySelector('#pricing');
                if (pricingSection) {
                    pricingSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    });
});

// Handle package selection
function handlePackageSelection(packageType) {
    const packages = {
        basic: { name: 'Gói Cơ Bản', price: '50.000đ/tháng' },
        pro: { name: 'Gói Pro', price: '100.000đ/tháng' },
        enterprise: { name: 'Gói Enterprise', price: '500.000đ/tháng' }
    };
    
    const selectedPackage = packages[packageType];
    if (selectedPackage) {
        const confirmMsg = `Bạn đã chọn ${selectedPackage.name} (${selectedPackage.price})\n\nChúng tôi sẽ liên hệ với bạn qua email: ${currentUser.email}`;
        if (confirm(confirmMsg)) {
            showNotification(`Đã ghi nhận đơn hàng ${selectedPackage.name}. Chúng tôi sẽ liên hệ sớm!`);
            // Here you would typically send order to backend
        }
    }
}

// Modal Functions
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const closeBtns = document.querySelectorAll('.close');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');

// Open Login Modal
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Open Register Modal
if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        registerModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close Modals
closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Switch between Login and Register
if (switchToRegister) {
    switchToRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.remove('active');
        registerModal.classList.add('active');
    });
}

if (switchToLogin) {
    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.classList.remove('active');
        loginModal.classList.add('active');
    });
}

// Toggle Password Visibility
document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const passwordInput = document.getElementById(targetId);
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.classList.remove('fa-eye');
            this.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            this.classList.remove('fa-eye-slash');
            this.classList.add('fa-eye');
        }
    });
});

// Login Form Submission
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // Simulate login - In production, validate with backend
        const userData = {
            name: email.split('@')[0],
            email: email,
            loginTime: new Date().toISOString()
        };
        
        // Save login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(userData));
        isLoggedIn = true;
        currentUser = userData;
        
        // Update UI
        updateAuthUI();
        
        // Close modal and reset form
        loginModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        loginForm.reset();
        
        // Success message
        showNotification('Đăng nhập thành công! Chào mừng ' + userData.name);
    });
}

// Register Form Submission
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const phone = document.getElementById('registerPhone').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        // Validate passwords match
        if (password !== confirmPassword) {
            showNotification('Mật khẩu xác nhận không khớp!', 'error');
            return;
        }
        
        // Validate password length
        if (password.length < 8) {
            showNotification('Mật khẩu phải có ít nhất 8 ký tự!', 'error');
            return;
        }
        
        // Simulate registration - In production, save to backend
        const userData = {
            name: name,
            email: email,
            phone: phone,
            registerTime: new Date().toISOString()
        };
        
        // Save login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(userData));
        isLoggedIn = true;
        currentUser = userData;
        
        // Update UI
        updateAuthUI();
        
        // Close modal and reset form
        registerModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        registerForm.reset();
        
        // Success message
        showNotification('Đăng ký thành công! Chào mừng ' + name);
    });
}

// Social Login Buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const provider = btn.textContent.trim();
        alert('Đăng nhập với ' + provider + ' đang được phát triển!');
    });
});

// Forgot Password
document.querySelectorAll('.forgot-password').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const email = prompt('Nhập email của bạn để khôi phục mật khẩu:');
        if (email) {
            alert('Link khôi phục mật khẩu đã được gửi đến email: ' + email);
        }
    });
});