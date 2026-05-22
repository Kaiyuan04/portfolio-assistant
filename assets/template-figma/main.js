/**
 * Figma 风格 - 作品集网站交互脚本
 */

// 作品数据（由 AI 填充）
const portfolioData = {
  works: [
    // 示例作品，实际使用时替换
    // {
    //   id: 1,
    //   title: '作品名称',
    //   category: 'UI设计',
    //   desc: '简短描述',
    //   image: '图片链接',
    //   link: '项目链接',
    //   tags: ['Figma', '交互设计'],
    //   color: '#1ABCFE'
    // }
  ]
};

// DOM 元素
let mobileMenuBtn, mobileMenu, modal, modalClose;
let navBtns, filterBtns, workCards;

/**
 * 初始化
 */
function init() {
  // 获取 DOM 元素
  mobileMenuBtn = document.getElementById('mobileMenuBtn');
  mobileMenu = document.getElementById('mobileMenu');
  modal = document.getElementById('workModal');
  modalClose = document.getElementById('modalClose');
  navBtns = document.querySelectorAll('.nav-btn, .mobile-nav-btn');
  filterBtns = document.querySelectorAll('.filter-btn');
  workCards = document.querySelectorAll('.work-card');
  const viewBtns = document.querySelectorAll('.view-btn');
  const emailBtn = document.getElementById('emailBtn');

  // 移动端菜单切换
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }

  // 平滑滚动导航
  navBtns.forEach(btn => {
    btn.addEventListener('click', handleNavClick);
  });

  // 作品筛选
  filterBtns.forEach(btn => {
    btn.addEventListener('click', handleFilterClick);
  });

  // 查看详情按钮
  viewBtns.forEach(btn => {
    btn.addEventListener('click', handleViewClick);
  });

  // 关闭弹窗
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 键盘 ESC 关闭弹窗
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 复制邮箱
  if (emailBtn) {
    emailBtn.addEventListener('click', handleEmailClick);
  }

  // 初始化动画
  initHeroAnimation();
  initCardAnimations();
  initScrollAnimation();
}

/**
 * 移动端菜单切换
 */
function toggleMobileMenu() {
  mobileMenuBtn.classList.toggle('active');
  mobileMenu.classList.toggle('active');
}

/**
 * 平滑滚动到目标区块
 */
function handleNavClick(e) {
  const targetId = e.target.dataset.target;
  const targetSection = document.getElementById(targetId);
  
  if (targetSection) {
    e.preventDefault();
    targetSection.scrollIntoView({ behavior: 'smooth' });
    
    // 关闭移动端菜单
    mobileMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    
    // 更新导航按钮状态
    navBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.target === targetId) {
        btn.classList.add('active');
      }
    });
  }
}

/**
 * 作品筛选
 */
function handleFilterClick(e) {
  const filter = e.target.dataset.filter;
  
  // 更新按钮状态
  filterBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn === e.target) {
      btn.classList.add('active');
    }
  });

  // 筛选作品卡片
  workCards.forEach((card, index) => {
    const category = card.dataset.category;
    if (filter === 'all' || category === filter) {
      card.classList.remove('hidden');
      // 添加动画
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px) scale(0.95)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, index * 80);
    } else {
      card.classList.add('hidden');
    }
  });
}

/**
 * 查看作品详情
 */
function handleViewClick(e) {
  e.stopPropagation();
  const workId = parseInt(e.target.dataset.work);
  const work = portfolioData.works.find(w => w.id === workId);
  
  if (work) {
    openModal(work);
  }
}

/**
 * 打开弹窗
 */
function openModal(work) {
  // 填充弹窗内容
  document.getElementById('modalImage').src = work.image;
  document.getElementById('modalImage').alt = work.title;
  document.getElementById('modalCategory').textContent = work.category;
  document.getElementById('modalCategory').style.color = work.color || '#1ABCFE';
  document.getElementById('modalTitle').textContent = work.title;
  document.getElementById('modalDesc').textContent = work.desc;

  // 填充标签
  const modalTags = document.getElementById('modalTags');
  if (work.tags && modalTags) {
    modalTags.innerHTML = work.tags.map(tag => 
      `<span class="modal-tag">${tag}</span>`
    ).join('');
  }

  // 显示弹窗
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // 添加入场动画
  const modalContent = modal.querySelector('.modal-content');
  modalContent.style.opacity = '0';
  modalContent.style.transform = 'scale(0.9) translateY(20px)';
  setTimeout(() => {
    modalContent.style.transition = 'opacity 0.3s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    modalContent.style.opacity = '1';
    modalContent.style.transform = 'scale(1) translateY(0)';
  }, 10);
}

/**
 * 关闭弹窗
 */
function closeModal() {
  const modalContent = modal.querySelector('.modal-content');
  modalContent.style.opacity = '0';
  modalContent.style.transform = 'scale(0.95)';
  
  setTimeout(() => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    modalContent.style.transition = 'none';
    modalContent.style.opacity = '1';
    modalContent.style.transform = 'scale(1)';
  }, 200);
}

/**
 * 复制邮箱
 */
async function handleEmailClick(e) {
  e.preventDefault();
  const email = e.currentTarget.href.replace('mailto:', '');
  
  try {
    await navigator.clipboard.writeText(email);
    showToast('邮箱地址已复制到剪贴板 ✨');
  } catch (err) {
    // 降级处理：打开邮件客户端
    window.location.href = `mailto:${email}`;
  }
}

/**
 * 显示提示信息
 */
function showToast(message) {
  // 创建 Toast 元素
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">✓</span>
    <span class="toast-message">${message}</span>
  `;
  document.body.appendChild(toast);
  
  // 显示动画
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // 隐藏并移除
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}

/**
 * 英雄区域入场动画
 */
function initHeroAnimation() {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent) return;

  // 初始状态
  heroContent.style.opacity = '0';
  heroContent.style.transform = 'translateY(40px)';
  
  // 入场动画
  setTimeout(() => {
    heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    heroContent.style.opacity = '1';
    heroContent.style.transform = 'translateY(0)';
  }, 100);

  // 子元素依次入场
  const children = heroContent.children;
  Array.from(children).forEach((child, index) => {
    child.style.opacity = '0';
    child.style.transform = 'translateY(20px)';
    setTimeout(() => {
      child.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      child.style.opacity = '1';
      child.style.transform = 'translateY(0)';
    }, 200 + index * 100);
  });
}

/**
 * 卡片入场动画（视差滚动）
 */
function initCardAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }, index * 80);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  workCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px) scale(0.95)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(card);
  });
}

/**
 * 滚动动画
 */
function initScrollAnimation() {
  // 导航栏滚动效果
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });

  // 渐入元素
  const fadeElements = document.querySelectorAll('.about-content, .contact-content');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, {
    threshold: 0.2
  });

  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    fadeObserver.observe(el);
  });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 添加 Toast 样式
const style = document.createElement('style');
style.textContent = `
  .toast {
    position: fixed;
    bottom: 40px;
    left: 50%;
    transform: translateX(-50%) translateY(30px);
    background: linear-gradient(135deg, #1ABCFE, #A259FF);
    color: #fff;
    padding: 14px 28px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    z-index: 300;
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 8px 24px rgba(26, 188, 254, 0.4);
  }
  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  .toast-icon {
    width: 20px;
    height: 20px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
  }
  
  /* 导航栏滚动效果 */
  .navbar.scrolled {
    background: rgba(255, 255, 255, 0.98);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }
  
  /* 渐入动画 */
  .fade-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  
  /* 弹窗标签样式 */
  .modal-tag {
    display: inline-block;
    background: #F5F5F5;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 0.85rem;
    color: #6B6B6B;
    margin-right: 8px;
    margin-bottom: 8px;
  }
`;
document.head.appendChild(style);