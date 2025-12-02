/**
 * TC.Link - Site Scripts
 * Organizado em módulos para melhor manutenibilidade
 */

// ============================================
// CONSTANTES
// ============================================

const SELECTORS = {
  mobileMenuBtn: '#mobileMenuBtn',
  mobileMenu: '#mobileMenu',
  navLinks: 'a[href^="#"]',
  sections: '.section',
  contactForm: '#contactForm',
  formMessage: '#formMessage',
  newsletterForm: '#newsletterForm'
};

const OBSERVER_OPTIONS = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

// ============================================
// UTILITÁRIOS
// ============================================

const utils = {
  /**
   * Seleciona um elemento do DOM
   */
  $(selector) {
    return document.querySelector(selector);
  },

  /**
   * Seleciona múltiplos elementos do DOM
   */
  $$(selector) {
    return document.querySelectorAll(selector);
  },

  /**
   * Remove classe de um elemento
   */
  removeClass(element, className) {
    if (element) element.classList.remove(className);
  },

  /**
   * Adiciona classe a um elemento
   */
  addClass(element, className) {
    if (element) element.classList.add(className);
  },

  /**
   * Alterna classe de um elemento
   */
  toggleClass(element, className) {
    if (element) element.classList.toggle(className);
  }
};

// ============================================
// NAVEGAÇÃO MOBILE
// ============================================

const Navigation = {
  init() {
    const menuBtn = utils.$(SELECTORS.mobileMenuBtn);
    const mobileMenu = utils.$(SELECTORS.mobileMenu);

    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        utils.toggleClass(mobileMenu, 'active');
        this.updateAriaLabel(menuBtn, mobileMenu);
      });
    }
  },

  updateAriaLabel(btn, menu) {
    const isOpen = menu.classList.contains('active');
    btn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    btn.setAttribute('aria-expanded', isOpen);
  },

  close() {
    const mobileMenu = utils.$(SELECTORS.mobileMenu);
    if (mobileMenu) {
      utils.removeClass(mobileMenu, 'active');
    }
  }
};

// ============================================
// SCROLL SUAVE
// ============================================

const SmoothScroll = {
  init() {
    const links = utils.$$(SELECTORS.navLinks);
    
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        this.handleClick(e, link);
      });
    });
  },

  handleClick(e, link) {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    
    if (targetId === '#') return;
    
    const targetElement = utils.$(targetId);
    
    if (targetElement) {
      const headerHeight = 80;
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Fecha o menu mobile após clicar
      Navigation.close();
    }
  }
};

// ============================================
// ANIMAÇÕES ON SCROLL
// ============================================

const ScrollAnimations = {
  observer: null,

  init() {
    if ('IntersectionObserver' in window) {
      this.createObserver();
      this.observeSections();
    } else {
      // Fallback para navegadores que não suportam IntersectionObserver
      this.fallbackAnimation();
    }
  },

  createObserver() {
    this.observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
          utils.addClass(entry.target, 'visible');
          // Para de observar após animação
          this.observer.unobserve(entry.target);
        }
      });
    }, OBSERVER_OPTIONS);
  },

  observeSections() {
    const sections = utils.$$(SELECTORS.sections);
    sections.forEach(section => {
      this.observer.observe(section);
    });
    
    // Anima cards com delay escalonado
    this.observeCards();
  },
  
  observeCards() {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            utils.addClass(entry.target, 'animate-in');
            cardObserver.unobserve(entry.target);
          }, index * 100);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    const serviceCards = utils.$$('.service-card');
    const teamMembers = utils.$$('.team-member');
    
    [...serviceCards, ...teamMembers].forEach(card => {
      cardObserver.observe(card);
    });
  },

  fallbackAnimation() {
    const sections = utils.$$(SELECTORS.sections);
    sections.forEach(section => {
      utils.addClass(section, 'visible');
    });
  }
};

// ============================================
// FORMULÁRIO DE CONTATO
// ============================================

const ContactForm = {
  init() {
    const form = utils.$(SELECTORS.contactForm);
    if (form) {
      form.addEventListener('submit', (e) => {
        this.handleSubmit(e, form);
      });
    }
  },

  handleSubmit(e, form) {
    e.preventDefault();
    
    const formData = this.getFormData(form);
    const messageElement = utils.$(SELECTORS.formMessage);
    
    // Validação básica
    if (!this.validateForm(formData)) {
      this.showMessage(messageElement, 'Por favor, preencha todos os campos obrigatórios.', 'error');
      return;
    }
    
    // Simula envio (aqui você integraria com seu backend)
    this.submitForm(formData, form, messageElement);
  },

  getFormData(form) {
    return {
      name: form.querySelector('#name').value.trim(),
      email: form.querySelector('#email').value.trim(),
      phone: form.querySelector('#phone').value.trim(),
      message: form.querySelector('#message').value.trim()
    };
  },

  validateForm(data) {
    return data.name && data.email && data.message && this.isValidEmail(data.email);
  },

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  submitForm(formData, form, messageElement) {
    // Aqui você faria a requisição real para o backend
    console.log('Form data:', formData);
    
    // Simula sucesso
    this.showMessage(messageElement, 'Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    form.reset();
    
    // Remove mensagem após 5 segundos
    setTimeout(() => {
      this.hideMessage(messageElement);
    }, 5000);
  },

  showMessage(element, message, type) {
    if (!element) return;
    
    // Remove classes anteriores
    utils.removeClass(element, 'success');
    utils.removeClass(element, 'error');
    utils.removeClass(element, 'active');
    
    // Adiciona classe do tipo
    utils.addClass(element, type);
    utils.addClass(element, 'active');
    
    element.textContent = message;
    
    // Scroll para a mensagem
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  hideMessage(element) {
    if (element) {
      utils.removeClass(element, 'active');
    }
  }
};

// ============================================
// NEWSLETTER
// ============================================

const Newsletter = {
  init() {
    const form = utils.$(SELECTORS.newsletterForm);
    if (form) {
      form.addEventListener('submit', (e) => {
        this.handleSubmit(e, form);
      });
    }
  },

  handleSubmit(e, form) {
    e.preventDefault();
    
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (!this.isValidEmail(email)) {
      this.showMessage(form, 'Por favor, insira um email válido.', 'error');
      return;
    }
    
    // Simula envio
    this.submitEmail(email, form);
  },

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  submitEmail(email, form) {
    // Aqui você faria a requisição real para o backend
    console.log('Newsletter email:', email);
    
    this.showMessage(form, 'Obrigado por se inscrever!', 'success');
    form.reset();
  },

  showMessage(form, message, type) {
    // Remove mensagem anterior se existir
    const existingMessage = form.parentElement.querySelector('.newsletter-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Cria nova mensagem
    const messageElement = document.createElement('div');
    messageElement.className = `newsletter-message ${type}`;
    messageElement.style.cssText = `
      margin-top: 0.5rem;
      font-size: 0.875rem;
      color: ${type === 'success' ? '#10b981' : '#ef4444'};
    `;
    messageElement.textContent = message;
    
    form.parentElement.appendChild(messageElement);
    
    // Remove mensagem após 3 segundos
    setTimeout(() => {
      messageElement.remove();
    }, 3000);
  }
};

// ============================================
// HEADER SCROLL EFFECT (Opcional)
// ============================================

const HeaderScroll = {
  init() {
    const header = utils.$('.header');
    if (!header) return;
    
    let lastScroll = 0;
    let ticking = false;
    
    const updateHeader = () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        utils.addClass(header, 'scrolled');
      } else {
        utils.removeClass(header, 'scrolled');
      }
      
      lastScroll = currentScroll;
      ticking = false;
    };
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    });
  }
};

// ============================================
// PARALLAX EFFECT
// ============================================

const Parallax = {
  init() {
    if (window.innerWidth < 768) return; // Desabilita em mobile
    
    const hero = utils.$('.hero');
    if (!hero) return;
    
    let ticking = false;
    
    const updateParallax = () => {
      const scrolled = window.pageYOffset;
      const heroContent = utils.$('.hero__content');
      
      if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
      }
      
      ticking = false;
    };
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
  }
};

// ============================================
// LAZY LOADING DE IMAGENS
// ============================================

const LazyImages = {
  init() {
    if ('IntersectionObserver' in window) {
      this.initLazyLoading();
    } else {
      // Fallback: carrega todas as imagens imediatamente
      this.loadAllImages();
    }
  },

  initLazyLoading() {
    const images = utils.$$('img[loading="lazy"]');
    
    if (images.length === 0) return;
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // Se a imagem ainda não foi carregada
          if (img.dataset.src || img.src === '') {
            img.src = img.dataset.src || img.src;
            img.onload = () => {
              utils.addClass(img, 'loaded');
            };
            img.onerror = () => {
              utils.addClass(img, 'loaded');
            };
          } else {
            utils.addClass(img, 'loaded');
          }
          
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px'
    });
    
    images.forEach(img => {
      imageObserver.observe(img);
    });
  },

  loadAllImages() {
    const images = utils.$$('img[loading="lazy"]');
    images.forEach(img => {
      utils.addClass(img, 'loaded');
    });
  }
};

// ============================================
// INICIALIZAÇÃO
// ============================================

const App = {
  init() {
    // Aguarda o DOM estar pronto
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.start());
    } else {
      this.start();
    }
  },

  start() {
    Navigation.init();
    SmoothScroll.init();
    ScrollAnimations.init();
    ContactForm.init();
    Newsletter.init();
    HeaderScroll.init();
    LazyImages.init();
    Parallax.init();
    
    // Adiciona efeito de cursor personalizado em desktop (opcional)
    // if (window.innerWidth > 768) {
    //   this.initCursorEffect();
    // }
    
    console.log('TC.Link - Site inicializado');
  },
  
  initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      width: 20px;
      height: 20px;
      border: 2px solid var(--color-primary);
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: width 0.3s, height 0.3s, opacity 0.3s;
      opacity: 0;
      mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);
    
    const cursorDot = document.createElement('div');
    cursorDot.className = 'custom-cursor-dot';
    cursorDot.style.cssText = `
      width: 6px;
      height: 6px;
      background: var(--color-primary);
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      opacity: 0;
      mix-blend-mode: difference;
    `;
    document.body.appendChild(cursorDot);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.opacity = '1';
      cursorDot.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });
    
    // Anima o cursor suavemente
    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;
      
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
      
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
    
    // Efeito ao passar sobre elementos interativos
    const interactiveElements = utils.$$('a, button, .btn, .service-card, .team-member');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
      });
    });
  }
};

// Inicia a aplicação
App.init();
