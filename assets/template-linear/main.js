// Linear Style Portfolio - JavaScript

// Initialize portfolio with data
function initPortfolio(data) {
  // Render works
  renderWorks(data.works);
  
  // Render skills
  renderSkills(data.skills);
  
  // Set up event listeners
  setupEventListeners();
  
  // Initialize animations
  initAnimations();
  
  // Initialize navigation
  initNavigation();
}

// Render works grid
function renderWorks(works) {
  const grid = document.getElementById('worksGrid');
  if (!grid) return;
  
  grid.innerHTML = works.map(work => `
    <div class="work-card fade-in" data-category="${work.category}" data-id="${work.id}">
      <div class="work-image">
        <img src="${work.image}" alt="${work.title}" loading="lazy">
        <div class="work-overlay">
          <span class="view-icon">◈</span>
        </div>
      </div>
      <div class="work-info">
        <span class="work-category">${work.categoryLabel}</span>
        <h3 class="work-title">${work.title}</h3>
        <p class="work-desc">${work.description}</p>
      </div>
    </div>
  `).join('');
  
  // Add click listeners to cards
  grid.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('click', () => {
      const workId = parseInt(card.dataset.id);
      const work = works.find(w => w.id === workId);
      if (work) openModal(work);
    });
  });
}

// Render skills
function renderSkills(skills) {
  const skillsList = document.querySelector('.skills-list');
  if (!skillsList) return;
  
  skillsList.innerHTML = skills.map(skill => `
    <span class="skill-tag">${skill}</span>
  `).join('');
}

// Setup event listeners
function setupEventListeners() {
  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter works
      const filter = btn.dataset.filter;
      filterWorks(filter);
    });
  });
  
  // Modal close
  const modal = document.getElementById('workModal');
  const modalOverlay = modal.querySelector('.modal-overlay');
  const modalClose = modal.querySelector('.modal-close');
  
  modalOverlay.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);
  
  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
  
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

// Filter works by category
function filterWorks(category) {
  const cards = document.querySelectorAll('.work-card');
  
  cards.forEach((card, index) => {
    const cardCategory = card.dataset.category;
    
    if (category === 'all' || cardCategory === category) {
      card.classList.remove('hidden');
      // Stagger animation
      card.style.transitionDelay = `${index * 0.05}s`;
    } else {
      card.classList.add('hidden');
      card.style.transitionDelay = '0s';
    }
  });
}

// Open modal with work details
function openModal(work) {
  const modal = document.getElementById('workModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <img src="${work.images[0]}" alt="${work.title}" class="modal-work-image">
    <span class="modal-work-category">${work.categoryLabel}</span>
    <h2 class="modal-work-title">${work.title}</h2>
    
    <div class="modal-section">
      <h4>项目描述</h4>
      <p>${work.description}</p>
    </div>
    
    <div class="modal-section">
      <h4>挑战</h4>
      <p>${work.challenge}</p>
    </div>
    
    <div class="modal-section">
      <h4>解决方案</h4>
      <p>${work.solution}</p>
    </div>
    
    <div class="modal-section">
      <h4>成果</h4>
      <p>${work.result}</p>
    </div>
    
    <div class="modal-section">
      <h4>技术标签</h4>
      <div class="modal-tags">
        ${work.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('')}
      </div>
    </div>
    
    ${work.link ? `
    <div class="modal-section">
      <a href="${work.link}" target="_blank" class="btn-primary" style="display: inline-flex;">
        <span>查看项目</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </a>
    </div>
    ` : ''}
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  const modal = document.getElementById('workModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Initialize scroll animations
function initAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe all fade-in elements
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// Initialize navigation scroll effect
function initNavigation() {
  const nav = document.querySelector('.nav');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add/remove shadow based on scroll position
    if (currentScroll > 50) {
      nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
      nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        // Close mobile menu if open
        document.querySelector('.nav-links')?.classList.remove('active');
      }
    });
  });
}

// Copy email to clipboard
function copyEmail(email) {
  navigator.clipboard.writeText(email).then(() => {
    // Show notification
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = '邮箱地址已复制';
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      padding: 12px 24px;
      background: linear-gradient(135deg, #8B5CF6, #3B82F6);
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      color: white;
      z-index: 10000;
      animation: slideUp 0.3s ease, fadeOut 0.3s ease 2s forwards;
    `;
    document.body.appendChild(notification);
    
    // Remove notification after animation
    setTimeout(() => {
      notification.remove();
    }, 2300);
  });
}

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translate(-50%, 20px);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }
  
  @keyframes fadeOut {
    to {
      opacity: 0;
      transform: translate(-50%, -10px);
    }
  }
`;
document.head.appendChild(style);

// Export for use
window.initPortfolio = initPortfolio;
window.copyEmail = copyEmail;