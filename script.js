// شاشة التحميل
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);
});

// مؤشر الماوس المخصص
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
        cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });
    
    document.querySelectorAll('a, button, .file-item, .project-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = `scale(1.5)`;
            cursorOutline.style.borderColor = '#ff6b9d';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = `scale(1)`;
            cursorOutline.style.borderColor = '#9b4dff';
        });
    });
}

// شريط التنقل - تظليل عند التمرير
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    }
});

// تفعيل الروابط في شريط التنقل
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// القائمة المتنقلة
const menuToggle = document.querySelector('.menu-toggle');
const navLinksContainer = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });
}

// تمرير سلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            navLinksContainer.classList.remove('active');
        }
    });
});

// تأثير الأرقام المتزايدة
const stats = document.querySelectorAll('.stat-number');
const animateNumbers = () => {
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        const updateNumber = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target;
            }
        };
        updateNumber();
    });
};

// تشغيل تأثير الأرقام عند ظهور القسم
const observerOptions = { threshold: 0.5 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            observer.disconnect();
        }
    });
}, observerOptions);
const heroSection = document.querySelector('#home');
if (heroSection) observer.observe(heroSection);

// تأثير المهارات - شريط التقدم
const skillBars = document.querySelectorAll('.skill-bar');
const animateSkills = () => {
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
    });
};

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
            skillsObserver.disconnect();
        }
    });
}, { threshold: 0.3 });
const skillsSection = document.querySelector('#skills');
if (skillsSection) skillsObserver.observe(skillsSection);

// Before/After Sliders
function initSlider(sliderId) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;
    
    const afterImage = slider.querySelector('.after-image');
    const handle = slider.querySelector('.slider-handle');
    let isDragging = false;
    
    const updateSlider = (x) => {
        const rect = slider.getBoundingClientRect();
        let position = (x - rect.left) / rect.width;
        position = Math.min(Math.max(position, 0), 1);
        afterImage.style.width = `${position * 100}%`;
        handle.style.left = `${position * 100}%`;
    };
    
    handle.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
    });
    
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSlider(e.clientX);
    });
    
    window.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    slider.addEventListener('click', (e) => {
        updateSlider(e.clientX);
    });
    
    // للشاشات اللمسية
    handle.addEventListener('touchstart', (e) => {
        isDragging = true;
        e.preventDefault();
    });
    
    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updateSlider(e.touches[0].clientX);
    });
    
    window.addEventListener('touchend', () => {
        isDragging = false;
    });
}

initSlider('slider1');
initSlider('slider2');
initSlider('slider3');

// نموذج التواصل
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('شكراً لتواصلك! سأرد عليك قريباً 📩');
        contactForm.reset();
    });
}

// تأثير ظهور العناصر عند التمرير
const fadeElements = document.querySelectorAll('.project-card, .skill-card, .contact-card, .about-content > *');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    fadeObserver.observe(el);
});

// تأثير الكتابة التلقائية للعناوين (اختياري)
const heroTagline = document.querySelector('.hero-tagline');
if (heroTagline) {
    const text = heroTagline.innerHTML;
    heroTagline.innerHTML = '';
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTagline.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    setTimeout(typeWriter, 500);
}

console.log('🚀 موقع محمد السيد - Portfolio جاهز!');