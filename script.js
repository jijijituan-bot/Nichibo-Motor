// 平滑滚动导航
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// 移动端菜单切换（如需要）
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        const navbar = document.querySelector('.navbar .container');
        const navMenu = document.querySelector('.nav-menu');
        
        if (!document.querySelector('.menu-toggle')) {
            const menuToggle = document.createElement('button');
            menuToggle.className = 'menu-toggle';
            menuToggle.innerHTML = '☰';
            menuToggle.style.cssText = `
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                display: block;
            `;
            
            menuToggle.addEventListener('click', () => {
                navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'var(--primary-blue)';
                navMenu.style.padding = '1rem';
            });
            
            navbar.appendChild(menuToggle);
        }
    }
};

// 页面加载完成后执行
window.addEventListener('load', () => {
    createMobileMenu();
});

// 窗口大小改变时重新检查
window.addEventListener('resize', () => {
    createMobileMenu();
});

// 数字动画效果
const animateNumbers = () => {
    const numbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                
                // 简单的淡入效果
                target.style.opacity = '0';
                setTimeout(() => {
                    target.style.transition = 'opacity 0.8s';
                    target.style.opacity = '1';
                }, 100);
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    numbers.forEach(number => observer.observe(number));
};

// 执行数字动画
animateNumbers();

// 添加滚动显示动画
const observeElements = () => {
    const elements = document.querySelectorAll('.philosophy-item, .rd-team, .stat-card, .adv-item, .vision-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(element);
    });
};

// 执行滚动动画
observeElements();

// 时间线展开/收起功能
const timelineToggleBtn = document.getElementById('timelineToggleBtn');
const timelineCollapsible = document.getElementById('timelineCollapsible');

if (timelineToggleBtn && timelineCollapsible) {
    timelineToggleBtn.addEventListener('click', () => {
        const isExpanded = timelineCollapsible.classList.contains('expanded');
        const toggleText = timelineToggleBtn.querySelector('.toggle-text');
        
        if (isExpanded) {
            // 收起
            timelineCollapsible.classList.remove('expanded');
            timelineToggleBtn.classList.remove('expanded');
            toggleText.textContent = '查看完整历程';
            
            // 平滑滚动到时间线顶部
            setTimeout(() => {
                const timeline = document.getElementById('timeline');
                const offsetTop = timeline.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }, 100);
        } else {
            // 展开
            timelineCollapsible.classList.add('expanded');
            timelineToggleBtn.classList.add('expanded');
            toggleText.textContent = '收起历程';
        }
    });
}

// 证书照片放大功能
const certificateCards = document.querySelectorAll('.certificate-card');
const body = document.body;

// 创建放大查看器
const createLightbox = () => {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <img src="" alt="" class="lightbox-img">
            <div class="lightbox-info">
                <h3></h3>
                <p></p>
            </div>
        </div>
    `;
    body.appendChild(lightbox);
    return lightbox;
};

let lightbox = null;

certificateCards.forEach(card => {
    card.addEventListener('click', () => {
        if (!lightbox) {
            lightbox = createLightbox();
        }
        
        const img = card.querySelector('.certificate-img');
        const overlay = card.querySelector('.certificate-overlay');
        const title = overlay.querySelector('h4').textContent;
        const desc = overlay.querySelector('p').textContent;
        
        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const lightboxTitle = lightbox.querySelector('.lightbox-info h3');
        const lightboxDesc = lightbox.querySelector('.lightbox-info p');
        
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        
        lightbox.classList.add('active');
        body.style.overflow = 'hidden';
    });
});

// 关闭放大查看器
body.addEventListener('click', (e) => {
    if (e.target.classList.contains('lightbox') || 
        e.target.classList.contains('lightbox-close')) {
        if (lightbox) {
            lightbox.classList.remove('active');
            body.style.overflow = '';
        }
    }
});

// ESC键关闭
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        body.style.overflow = '';
    }
});

// 车间照片轮播图功能
const initCarousel = () => {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    
    if (!slides.length) return;
    
    let currentSlide = 0;
    let autoPlayInterval;
    
    const showSlide = (index) => {
        // 移除所有active类
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // 添加active类到当前幻灯片
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    };
    
    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    };
    
    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    };
    
    const goToSlide = (index) => {
        currentSlide = index;
        showSlide(currentSlide);
    };
    
    // 自动播放
    const startAutoPlay = () => {
        autoPlayInterval = setInterval(nextSlide, 4000);
    };
    
    const stopAutoPlay = () => {
        clearInterval(autoPlayInterval);
    };
    
    // 按钮事件
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }
    
    // 指示器事件
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });
    
    // 鼠标悬停时暂停自动播放
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }
    
    // 键盘控制
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        }
    });
    
    // 启动自动播放
    startAutoPlay();
};

// 页面加载完成后初始化轮播图
window.addEventListener('load', () => {
    initCarousel();
});

// 表单提交处理
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // 这里可以添加实际的表单提交逻辑
        // 例如：发送到后端API
        console.log('表单数据：', data);
        
        // 显示成功消息
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span>提交成功！</span>';
        submitBtn.style.background = '#28a745';
        submitBtn.disabled = true;
        
        // 3秒后重置表单
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    });
}
