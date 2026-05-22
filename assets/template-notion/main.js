/**
 * Notion 风格 - 作品集网站交互脚本
 */

// 作品数据（由 AI 填充）
const portfolioData = {
  works: [
    // 示例作品，实际使用时替换
    // {
    //   id: 1,
    //   title: '作品名称',
    //   category: '品牌设计',
    //   desc: '简短描述',
    //   image: '图片链接',
    //   link: '项目链接'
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

  // 初始化技能标签动画
  initSkillTagsAnimation();

  // 初始化卡片入场动画
  initCardAnimations();
}

/**
 * 移动端菜单切换
 */
function toggleMobileMenu() {
  mobileMenu.classList.toggle('active');
  const isOpen = mobileMenu.classList.contains('active');
  mobileMenuBtn.textContent = isOpen ? '✕' : '☰';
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
    mobileMenuBtn.textContent = '☰';
    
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
  workCards.forEach(card => {
    const category = card.dataset.category;
    if (filter === 'all' || category === filter) {
      card.classList.remove('hidden');
      // 添加动画
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 10);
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
  document.getElementById('modalTitle').textContent = work.title;
  document.getElementById('modalDesc').textContent = work.desc;

  // 显示弹窗
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/**
 * 关闭弹窗
 */
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/**
 * 复制邮箱
 */
async function handleEmailClick(e) {
  e.preventDefault();
  const email = e.currentTarget.href.replace('mailto:', '');
  
  try {
    await navigator.clipboard.writeText(email);
    showToast('邮箱地址已复制到剪贴板');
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
  toast.textContent = message;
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
  }, 2000);
}

/**
 * 技能标签动画
 */
function initSkillTagsAnimation() {
  const skillTags = document.querySelectorAll('.skill-tag');
  skillTags.forEach((tag, index) => {
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(10px)';
    setTimeout(() => {
      tag.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      tag.style.opacity = '1';
      tag.style.transform = 'translateY(0)';
    }, 100 + index * 50);
  });
}

/**
 * 卡片入场动画
 */
function initCardAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  workCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    setTimeout(() => {
      observer.observe(card);
    }, index * 100);
  });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 添加 Toast 样式
const style = document.createElement('style');
style.textContent = `
  .toast {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #37352F;
    color: #fff;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 300;
    opacity: 0;
    transition: all 0.3s ease;
  }
  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;
document.head.appendChild(style);