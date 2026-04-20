document.addEventListener('DOMContentLoaded', () => {
    initPageLoader();
    initNavigation();
    initThemeToggle();
    initMobileMenu();
    initTypewriter();
    initSmoothScroll();
    initScrollSpy();
    initScrollAnimations();
    initScrollAnimationsEnhanced();
    initRouteTransitions();
    initProjectFilters();
    initProjectModal();
    initContactForm();
    initBackToTop();
});

const projectsData = {
    1: {
        title: '智能电商平台',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20e-commerce%20website%20dashboard%20with%20product%20listings%2C%20shopping%20cart%2C%20clean%20UI%20design%2C%20blue%20color%20scheme&image_size=landscape_16_9',
        description: '这是一个功能完善的B2C电商平台，采用现代化的前端技术栈构建。项目包含完整的商品展示、购物车、订单管理、用户认证等核心电商功能。界面设计注重用户体验，采用响应式布局完美适配各种设备尺寸。',
        features: [
            '商品分类浏览与搜索',
            '购物车管理与结算',
            '用户登录注册系统',
            '订单状态跟踪',
            '响应式设计适配移动端'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Responsive Design'],
        challenges: '在开发过程中，最大的挑战是实现流畅的购物车状态管理和响应式布局的兼容性测试。通过模块化的JavaScript架构和细致的CSS媒体查询，成功解决了这些问题。',
        liveUrl: '#',
        githubUrl: '#'
    },
    2: {
        title: '任务管理应用',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=task%20management%20application%20interface%20with%20kanban%20board%2C%20task%20lists%2C%20calendar%20view%2C%20modern%20dark%20theme&image_size=landscape_16_9',
        description: '一款基于Web的任务管理工具，支持看板视图、列表视图和日历视图三种展示方式。应用采用拖拽交互实现任务状态的快速切换，帮助团队高效协作和项目管理。',
        features: [
            '拖拽式看板管理',
            '任务优先级标记',
            '截止日期提醒',
            '多视图切换',
            '数据本地持久化'
        ],
        technologies: ['JavaScript', 'Drag & Drop API', 'LocalStorage', 'CSS Flexbox', 'CSS Grid'],
        challenges: '实现流畅的拖拽交互和跨视图的数据同步是主要难点。通过封装统一的数据层和事件委托机制，确保了不同视图间的状态一致性。',
        liveUrl: '#',
        githubUrl: '#'
    },
    3: {
        title: '移动端UI设计',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20mobile%20app%20UI%20design%20showcase%2C%20multiple%20screen%20mockups%2C%20gradient%20colors%2C%20clean%20minimal%20style&image_size=landscape_16_9',
        description: '为社交应用设计的完整移动端UI套件，包含超过30个精心设计的页面组件。设计遵循现代移动应用的设计规范，注重用户体验和视觉美感的平衡。',
        features: [
            '30+ 页面组件',
            '完整的设计系统',
            '深色/浅色主题',
            '可复用组件库',
            '交互动效设计'
        ],
        technologies: ['Figma', 'UI/UX Design', 'Mobile Design', 'Design System', 'Prototyping'],
        challenges: '在保持设计一致性的同时确保各页面的独特性是设计的关键。通过建立完整的设计系统（Design System），包括颜色规范、字体层级、组件库等，实现了高效且一致的设计流程。',
        liveUrl: '#',
        githubUrl: '#'
    },
    4: {
        title: '数据可视化平台',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=interactive%20data%20visualization%20dashboard%20with%20charts%2C%20graphs%2C%20maps%2C%20real-time%20analytics%20display&image_size=landscape_16_9',
        description: '企业级数据可视化解决方案，支持多种图表类型、实时数据更新和自定义仪表盘。平台采用Canvas和SVG技术实现高性能的图表渲染，帮助企业快速理解业务数据。',
        features: [
            '多种图表类型',
            '实时数据更新',
            '自定义仪表盘',
            '数据导出功能',
            '响应式布局'
        ],
        technologies: ['Canvas API', 'SVG', 'JavaScript', 'Data Visualization', 'CSS Animations'],
        challenges: '处理大量数据时的性能优化是主要挑战。通过数据采样、虚拟滚动和Canvas批量渲染等技术，实现了在保持视觉效果的同时确保流畅的交互体验。',
        liveUrl: '#',
        githubUrl: '#'
    },
    5: {
        title: '即时聊天应用',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=real-time%20chat%20messaging%20application%20interface%2C%20message%20bubbles%2C%20online%20status%2C%20typing%20indicator%2C%20modern%20design&image_size=landscape_16_9',
        description: '支持实时消息、表情包、文件传输的即时通讯应用。应用采用现代化的聊天界面设计，支持消息已读回执、输入状态显示、在线状态等社交应用常见功能。',
        features: [
            '实时消息推送',
            '表情包支持',
            '文件传输',
            '消息已读回执',
            '输入状态显示'
        ],
        technologies: ['WebSocket', 'JavaScript', 'File API', 'Real-time Communication', 'CSS Animations'],
        challenges: '实现流畅的消息动画和文件上传的进度跟踪是开发中的难点。通过CSS过渡动画和FileReader API的结合，提供了优秀的用户体验。',
        liveUrl: '#',
        githubUrl: '#'
    },
    6: {
        title: '品牌VI设计',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=corporate%20brand%20identity%20design%2C%20logo%20variations%2C%20business%20cards%2C%20letterheads%2C%20professional%20presentation&image_size=landscape_16_9',
        description: '为科技创业公司设计的完整品牌视觉识别系统。项目包含Logo设计、配色方案、字体规范、应用场景展示等全套品牌资产，帮助企业建立专业一致的品牌形象。',
        features: [
            'Logo多版本设计',
            '配色方案规范',
            '字体层级系统',
            '应用场景展示',
            '品牌使用指南'
        ],
        technologies: ['Brand Identity', 'Logo Design', 'Typography', 'Color Theory', 'Visual System'],
        challenges: '在保持品牌专业性的同时体现科技感是设计的核心。通过深入的竞品分析和多轮迭代，最终确定了以蓝紫色渐变为主色调的现代科技风格。',
        liveUrl: '#',
        githubUrl: '#'
    }
};

function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    });
}

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initThemeToggle() {
    const html = document.documentElement;
    const themeToggle = document.querySelector('.theme-toggle');
    const themeMenu = document.querySelector('.theme-menu');
    const themeOptions = document.querySelectorAll('.theme-option');
    
    let currentThemeMode = localStorage.getItem('themeMode') || 'dark';
    let currentSeason = localStorage.getItem('season') || 'default';
    
    applyTheme(currentThemeMode, currentSeason);
    updateActiveThemeOption();
    
    if (themeToggle && themeMenu) {
        themeToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            themeMenu.classList.toggle('show');
        });
        
        document.addEventListener('click', (e) => {
            if (!themeMenu.contains(e.target) && !themeToggle.contains(e.target)) {
                themeMenu.classList.remove('show');
            }
        });
    }
    
    themeOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const mode = option.getAttribute('data-theme-mode');
            const season = option.getAttribute('data-season');
            
            applyTheme(mode, season);
            currentThemeMode = mode;
            currentSeason = season;
            
            localStorage.setItem('themeMode', mode);
            localStorage.setItem('season', season);
            
            updateActiveThemeOption();
            
            if (themeMenu) {
                themeMenu.classList.remove('show');
            }
        });
    });
    
    function applyTheme(mode, season) {
        html.classList.remove('light-theme');
        html.removeAttribute('data-season');
        
        if (mode === 'light') {
            html.classList.add('light-theme');
        }
        
        if (season !== 'default') {
            html.setAttribute('data-season', season);
        }
    }
    
    function updateActiveThemeOption() {
        themeOptions.forEach(option => {
            const mode = option.getAttribute('data-theme-mode');
            const season = option.getAttribute('data-season');
            
            if (mode === currentThemeMode && season === currentSeason) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }
}

let currentSection = 'home';
let isTransitioning = false;

function initRouteTransitions() {
    const navLinks = document.querySelectorAll('.nav-link');
    const routeOverlay = document.getElementById('route-overlay');
    const sections = document.querySelectorAll('section.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            if (targetId === currentSection || isTransitioning) return;
            
            navigateToSection(targetId, link);
        });
    });
    
    function navigateToSection(targetId, navLink) {
        isTransitioning = true;
        const targetSection = document.getElementById(targetId);
        
        if (!targetSection) {
            isTransitioning = false;
            return;
        }
        
        if (routeOverlay) {
            routeOverlay.classList.add('active');
        }
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        if (navLink) {
            navLink.classList.add('active');
        }
        
        const previousSection = document.getElementById(currentSection);
        if (previousSection) {
            previousSection.classList.add('page-fade-out');
        }
        
        setTimeout(() => {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'auto'
            });
            
            const currentIndex = getSectionIndex(currentSection);
            const targetIndex = getSectionIndex(targetId);
            const animationClass = targetIndex > currentIndex ? 'page-slide-right' : 'page-slide-left';
            
            if (previousSection) {
                previousSection.classList.remove('page-fade-out');
            }
            
            targetSection.classList.add(animationClass);
            currentSection = targetId;
            
            setTimeout(() => {
                targetSection.classList.remove(animationClass);
                isTransitioning = false;
                
                if (routeOverlay) {
                    routeOverlay.classList.remove('active');
                }
            }, 500);
        }, 300);
    }
    
    function getSectionIndex(sectionId) {
        const sectionOrder = ['home', 'about', 'skills', 'projects', 'blog', 'contact'];
        return sectionOrder.indexOf(sectionId);
    }
}

function initScrollAnimationsEnhanced() {
    const sections = document.querySelectorAll('section.section');
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .blog-card, .stat-item, .about-image');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('section')) {
                    element.classList.add('section-enter');
                } else {
                    animateElementWithDelay(element);
                }
                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    function animateElementWithDelay(element) {
        const parent = element.closest('.skills-grid, .projects-grid, .blog-grid, .stats-grid');
        if (parent) {
            const siblings = Array.from(parent.children);
            const index = siblings.indexOf(element);
            const delay = index * 100;
            
            setTimeout(() => {
                element.style.animation = `fadeInUp 0.6s ease forwards`;
                element.style.opacity = '0';
            }, delay);
        } else {
            element.style.animation = `fadeInUp 0.6s ease forwards`;
            element.style.opacity = '0';
        }
    }
}

const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .skill-card,
    .project-card,
    .blog-card,
    .stat-item,
    .about-image {
        opacity: 0;
    }
`;
document.head.appendChild(additionalStyles);

function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('modal-open');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('modal-open');
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            if (navMenu.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('modal-open');
            }
        }
    });
}

function initTypewriter() {
    const typewriterElement = document.querySelector('.typewriter-text');
    const texts = [
        '前端开发工程师',
        'UI/UX 设计师',
        'Web 开发专家',
        '代码艺术家'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let timeout = isDeleting ? deletingSpeed : typingSpeed;
        
        if (!isDeleting && charIndex === currentText.length) {
            timeout = pauseTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            timeout = 500;
        }
        
        setTimeout(type, timeout);
    }
    
    type();
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('skill-progress')) {
                    const progress = element.getAttribute('data-progress');
                    animateSkillBar(element, progress);
                }
                
                if (element.classList.contains('stat-number')) {
                    const target = parseInt(element.getAttribute('data-target'));
                    animateNumber(element, target);
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.skill-progress').forEach(bar => {
        observer.observe(bar);
    });
    
    document.querySelectorAll('.stat-number').forEach(stat => {
        observer.observe(stat);
    });
}

function animateSkillBar(element, targetWidth) {
    setTimeout(() => {
        element.style.width = `${targetWidth}%`;
    }, 200);
}

function animateNumber(element, target) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const viewButtons = document.querySelectorAll('.view-project');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectId = button.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });
    
    function openProjectModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;
        
        modalBody.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="modal-image">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            
            <h4>主要功能</h4>
            <ul class="feature-list">
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            
            <h4>技术栈</h4>
            <ul class="tech-list">
                ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
            </ul>
            
            <h4>开发挑战</h4>
            <p>${project.challenges}</p>
            
            <div class="modal-actions">
                <a href="${project.liveUrl}" class="btn btn-primary" target="_blank">
                    查看演示
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="18" cy="5" r="3"/>
                        <circle cx="6" cy="12" r="3"/>
                        <circle cx="18" cy="19" r="3"/>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                    </svg>
                </a>
                <a href="${project.githubUrl}" class="btn btn-outline" target="_blank">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    GitHub
                </a>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    }
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    }
    
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        submitBtn.innerHTML = `
            <span>发送中...</span>
            <svg class="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
            </svg>
        `;
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = `
                <span>发送成功!</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            `;
            submitBtn.style.background = 'var(--success-color)';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                form.reset();
            }, 2000);
        }, 1500);
    });
}

function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .spinner {
        animation: spin 1s linear infinite;
    }
    
    .feature-list,
    .tech-list {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-sm);
        margin: var(--spacing-md) 0 var(--spacing-xl);
    }
    
    .feature-list li,
    .tech-list li {
        padding: var(--spacing-sm) var(--spacing-md);
        background: var(--bg-secondary);
        border-radius: var(--radius-full);
        font-size: var(--font-size-sm);
        color: var(--text-secondary);
    }
    
    .modal-image {
        width: 100%;
        border-radius: var(--radius-lg);
        margin-bottom: var(--spacing-xl);
    }
    
    .modal-actions {
        display: flex;
        gap: var(--spacing-md);
        margin-top: var(--spacing-xl);
        flex-wrap: wrap;
    }
    
    @media (max-width: 480px) {
        .modal-actions {
            flex-direction: column;
        }
        
        .modal-actions .btn {
            width: 100%;
        }
    }
`;
document.head.appendChild(style);