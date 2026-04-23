// Initialize AOS Animation
AOS.init({
  duration: 1000,
  once: true,
  offset: 100
});

// ========== DARK MODE TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });
}

// ========== DEADLINE COUNTDOWN (Current Date + Updates) ==========
function updateDeadline() {
  const today = new Date();
  let deadline;
  
  // Get current year
  const year = today.getFullYear();
  
  // Set deadline to June 30th of current year
  deadline = new Date(year, 5, 30, 23, 59, 59);
  
  // If we're past June 30th, set to next year
  if (today > deadline) {
    deadline = new Date(year + 1, 5, 30, 23, 59, 59);
  }
  
  const diff = deadline - today;
  
  if (diff <= 0) {
    document.getElementById('deadlineCountdown').innerHTML = 'EXPIRED - Contact us';
    return;
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 0) {
    document.getElementById('deadlineCountdown').innerHTML = `${days}d ${hours}h left`;
  } else if (hours > 0) {
    document.getElementById('deadlineCountdown').innerHTML = `${hours}h ${minutes}m left`;
  } else {
    document.getElementById('deadlineCountdown').innerHTML = `${minutes}m left - URGENT!`;
  }
}

updateDeadline();
setInterval(updateDeadline, 60000);

// ========== VISITOR COUNTER (Live Simulation) ==========
let visitorCount = 1247;
let activeUsers = 8;

setInterval(() => {
  // Simulate visitor changes
  visitorCount += Math.floor(Math.random() * 3) - 1;
  if (visitorCount < 1000) visitorCount = 1000;
  
  activeUsers += Math.floor(Math.random() * 3) - 1;
  if (activeUsers < 3) activeUsers = 3;
  if (activeUsers > 15) activeUsers = 15;
  
  document.getElementById('visitorCount').textContent = visitorCount.toLocaleString();
  document.getElementById('activeUsers').textContent = activeUsers;
}, 30000);

// ========== LIVE SUPPORT QUEUE ==========
let queuePosition = 3;
const queuePositionElem = document.getElementById('queuePosition');
const queueWaitTimeElem = document.getElementById('queueWaitTime');
const queueBar = document.getElementById('queueBar');
const joinQueueBtn = document.getElementById('joinQueueBtn');

if (joinQueueBtn) {
  joinQueueBtn.addEventListener('click', () => {
    queuePosition = Math.floor(Math.random() * 8) + 1;
    queuePositionElem.textContent = queuePosition;
    const waitMin = queuePosition * 2;
    queueWaitTimeElem.textContent = `${waitMin}-${waitMin + 3}`;
    queueBar.style.width = `${Math.max(10, 100 - queuePosition * 10)}%`;
    alert(`✅ You've joined the queue! Position: ${queuePosition}. Estimated wait: ${waitMin}-${waitMin + 3} minutes. We'll notify you!`);
  });
}

// ========== AI SERVICE FINDER ==========
const aiSearchBtn = document.getElementById('aiSearchBtn');
const aiSearchInput = document.getElementById('aiSearchInput');
const aiResults = document.getElementById('aiResults');

const serviceDatabase = {
  'kra pin': 'KRA PIN Application - Get your PIN in 24-48 hours. Cost: KES 500',
  'kra': 'KRA Services - PIN, Returns, Amnesty. Call 0786633967',
  'returns': 'KRA Nil Returns Filing - KES 1,000. Includes consultation',
  'passport': 'Passport Application - Processed via E-Citizen. 7-14 days. KES 2,500',
  'ntsa license': 'NTSA Driving License - New & renewal. KES 1,500',
  'ntsa': 'NTSA Services - Driving License, Logbook, TIMS Support',
  'helb': 'HELB Loan Application - KES 1,000. Includes form filling',
  'business cards': 'Business Card Design - 500 cards starting at KES 2,500',
  'design': 'Design Services - Business cards, posters, flyers, branding',
  'sha': 'SHA Registration - Social Health Authority. KES 500',
  'tsc': 'TSC Application - Teachers Service Commission. KES 1,000',
  'ecitizen': 'E-Citizen Services - Passport, Good Conduct, Account opening'
};

if (aiSearchBtn) {
  aiSearchBtn.addEventListener('click', () => {
    const query = aiSearchInput.value.toLowerCase().trim();
    let result = 'No matching service found. Please call 0786633967 for assistance.';
    
    for (const [key, value] of Object.entries(serviceDatabase)) {
      if (query.includes(key)) {
        result = value;
        break;
      }
    }
    
    aiResults.innerHTML = `<div class="ai-result-card" style="background:rgba(255,255,255,0.2); padding:1rem; border-radius:0.5rem;">🤖 <strong>Recommended Service:</strong><br>${result}<br><a href="#" class="btn-small" style="display:inline-block; margin-top:0.5rem; color:#ffd966;">Get Started →</a></div>`;
  });
}

// ========== FAQ ACCORDION ==========
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// ========== PORTFOLIO LIGHTBOX GALLERY ==========
const viewButtons = document.querySelectorAll('.view-project');
const lightbox = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClient = document.getElementById('lightboxClient');
const lightboxDesc = document.getElementById('lightboxDesc');
let currentIndex = 0;
const images = [];

viewButtons.forEach((btn, index) => {
  const imgSrc = btn.getAttribute('data-img');
  const client = btn.getAttribute('data-client');
  const desc = btn.getAttribute('data-desc');
  images.push({ src: imgSrc, client, desc });
  
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
  });
});

function updateLightbox() {
  if (images[currentIndex]) {
    lightboxImg.src = images[currentIndex].src;
    if (lightboxClient) lightboxClient.textContent = images[currentIndex].client;
    if (lightboxDesc) lightboxDesc.textContent = images[currentIndex].desc;
  }
}

const closeLightbox = document.querySelector('.close-lightbox');
if (closeLightbox) {
  closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });
}

const prevBtn = document.querySelector('.lightbox-prev');
const nextBtn = document.querySelector('.lightbox-next');

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateLightbox();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateLightbox();
  });
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });
}

const downloadSampleBtn = document.getElementById('downloadSampleBtn');
if (downloadSampleBtn) {
  downloadSampleBtn.addEventListener('click', () => {
    alert('📥 Sample design files will be sent to your email. Please call 0786633967!');
  });
}

// ========== LIVE CHAT WIDGET ==========
const chatWidget = document.getElementById('liveChatWidget');
const chatBtn = document.getElementById('chatBtn');
const minimizeChat = document.getElementById('minimizeChat');
const sendChatBtn = document.getElementById('sendChatBtn');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

if (chatBtn) {
  chatBtn.addEventListener('click', () => {
    chatWidget.classList.toggle('active');
  });
}

if (minimizeChat) {
  minimizeChat.addEventListener('click', () => {
    chatWidget.classList.remove('active');
  });
}

function addMessage(text, isSent = false) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${isSent ? 'sent' : 'received'}`;
  msgDiv.textContent = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (sendChatBtn && chatInput) {
  sendChatBtn.addEventListener('click', () => {
    const message = chatInput.value.trim();
    if (message) {
      addMessage(message, true);
      chatInput.value = '';
      
      setTimeout(() => {
        addMessage('👍 Thanks for reaching out! Our team will respond shortly. Call 0786633967 for immediate assistance.');
      }, 1000);
    }
  });
  
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendChatBtn.click();
    }
  });
}

// ========== WHATSAPP FLOAT WITH QUICK REPLIES ==========
const whatsappFloat = document.getElementById('whatsappFloat');
const whatsappMenu = document.getElementById('whatsappMenu');
const quickReplies = document.querySelectorAll('.quick-reply');

if (whatsappFloat) {
  whatsappFloat.addEventListener('click', (e) => {
    e.stopPropagation();
    whatsappMenu.classList.toggle('active');
  });
  
  document.addEventListener('click', () => {
    whatsappMenu.classList.remove('active');
  });
  
  if (whatsappMenu) {
    whatsappMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }
}

quickReplies.forEach(reply => {
  reply.addEventListener('click', () => {
    const message = reply.getAttribute('data-msg');
    const phone = '254786633967';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
    whatsappMenu.classList.remove('active');
  });
});

// ========== BUTTON HANDLERS ==========
const getStartedBtn = document.getElementById('getStartedBtn');
if (getStartedBtn) {
  getStartedBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert("🚀 Welcome to Favour Tech Service!\n\nHow can we help you today?\n\n✓ KRA PIN & Tax Filing\n✓ Passport & E-Citizen\n✓ NTSA Driving License\n✓ SHA Registration\n✓ Business Cards & Design\n✓ HELB, KUCCPS & TSC\n\nCall or WhatsApp us: 0786633967");
  });
}

const whatsappHeroBtn = document.getElementById('whatsappHeroBtn');
if (whatsappHeroBtn) {
  whatsappHeroBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('https://wa.me/254786633967?text=Hi!%20I%20need%20assistance%20with%20KRA/E-Citizen/NTSA/SHA%20services', '_blank');
  });
}

const mpesaBtn = document.getElementById('mpesaBtn');
if (mpesaBtn) {
  mpesaBtn.addEventListener('click', () => {
    alert("💚 M-Pesa Express\n\nPay Bill: 789654\nAccount: Your Phone Number\nAmount: KES 500 - 5000\n\nYou'll receive a confirmation STK push.");
  });
}

const callBtn = document.getElementById('callBtn');
if (callBtn) {
  callBtn.addEventListener('click', () => {
    window.location.href = 'tel:0786633967';
  });
}

const emergencyClose = document.getElementById('closeEmergency');
if (emergencyClose) {
  emergencyClose.addEventListener('click', () => {
    document.getElementById('emergencyBanner').style.display = 'none';
  });
}

const deadlineBtn = document.getElementById('deadlineBtn');
if (deadlineBtn) {
  deadlineBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert("📅 KRA Filing Deadline approaching! Contact us now to file your returns before the deadline. Call 0786633967");
  });
}

// ========== SCROLL ANIMATIONS ==========
const animateOnScroll = function() {
  const elements = document.querySelectorAll('.service-card, .help-card, .person-card, .team-member, .design-item, .feature, .logo-card, .ntsa-image-container, .sha-image-container, .promo-card, .achievement-card, .portfolio-item, .faq-item');
  
  elements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;
    
    if (elementPosition < screenPosition - 50) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
};

const animatedElements = document.querySelectorAll('.service-card, .help-card, .person-card, .team-member, .design-item, .feature, .logo-card, .ntsa-image-container, .sha-image-container, .promo-card, .achievement-card, .portfolio-item, .faq-item');
animatedElements.forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(30px)';
  element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', animateOnScroll);
animateOnScroll();

// ========== SMOOTH SCROLLING ==========
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ========== IMAGE ERROR HANDLING ==========
const images = document.querySelectorAll('img');
images.forEach(img => {
  img.addEventListener('error', function() {
    console.log('Image failed to load:', this.src);
  });
});

// ========== FOOTER YEAR ==========
const footer = document.querySelector('footer');
if (footer) {
  const yearSpan = document.createElement('span');
  yearSpan.style.display = 'block';
  yearSpan.style.fontSize = '0.7rem';
  yearSpan.style.marginTop = '0.5rem';
  yearSpan.style.opacity = '0.6';
  yearSpan.innerHTML = `© ${new Date().getFullYear()} Favour Tech Service. All rights reserved.`;
  footer.appendChild(yearSpan);
}

console.log('Favour Tech Service website loaded with all features!');