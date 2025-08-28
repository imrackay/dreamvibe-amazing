// User state management
let currentUser = null;
let isLoggedIn = false;
let userDreams = [];
let userPoints = 1250;
let currentSection = 'home';

// Dream interpretation database
const dreamDatabase = {
    love: {
        keywords: ['แฟน', 'รัก', 'จูบ', 'คนที่ชอบ', 'หัวใจ', 'คู่รัก', 'แต่งงาน', 'คบ'],
        interpretations: [
            {
                title: "💕 ความรักกำลังจะมา!",
                description: "ฝันนี้บอกว่าคุณกำลังเปิดใจรับความรักใหม่ หรือความสัมพันธ์ปัจจุบันกำลังจะดีขึ้น",
                advice: "เปิดใจให้กว้างและพร้อมรับสิ่งดีๆ ที่กำลังจะเข้ามา",
                lucky: "สีชมพู, วันศุกร์, เลข 7"
            },
            {
                title: "💖 คนที่ใช่กำลังคิดถึงคุณ",
                description: "มีคนที่แอบชอบคุณอยู่ใกล้ๆ แต่อาจจะยังไม่กล้าแสดงออก",
                advice: "สังเกตคนรอบข้างให้ดี อาจจะมีสัญญาณที่คุณพลาดไป",
                lucky: "สีแดง, ดอกกุหลาบ, เลข 2"
            }
        ]
    },
    nightmare: {
        keywords: ['ผี', 'ไล่', 'ตก', 'กลัว', 'วิ่ง', 'หนี', 'ตาย', 'มืด'],
        interpretations: [
            {
                title: "😰 ความเครียดที่สะสม",
                description: "ฝันร้ายมักเกิดจากความกดดันในชีวิตจริง จิตใต้สำนึกกำลังปล่อยความเครียดออกมา",
                advice: "หาเวลาพักผ่อนและทำกิจกรรมที่ชอบ อย่าเก็บความเครียดไว้คนเดียว",
                lucky: "สีน้ำเงิน, การทำสมาธิ, เลข 9"
            },
            {
                title: "👻 กำลังหลีกหนีปัญหา",
                description: "ฝันว่าถูกไล่หรือหนีจากอะไรบางอย่าง แสดงว่าคุณกำลังหลีกเลี่ยงปัญหาในชีวิตจริง",
                advice: "หันมาเผชิญหน้ากับปัญหาแทนการหนี ปัญหาจะแก้ได้ง่ายกว่าที่คิด",
                lucky: "สีเหลือง, การออกกำลังกาย, เลข 5"
            }
        ]
    },
    success: {
        keywords: ['สอบผ่าน', 'เงิน', 'ชนะ', 'สำเร็จ', 'ดัง', 'รวย', 'โชคดี'],
        interpretations: [
            {
                title: "🏆 ความสำเร็จใกล้แล้ว!",
                description: "ฝันดีเป็นสัญญาณว่าสิ่งที่คุณตั้งใจทำอยู่กำลังจะสำเร็จ",
                advice: "ทำต่อไปอย่าถอดใจ ความสำเร็จอยู่ไม่ไกล",
                lucky: "สีทอง, วันอาทิตย์, เลข 8"
            },
            {
                title: "💰 โชคลาภกำลังมา",
                description: "ฝันเห็นเงินหรือได้รับรางวัล บอกว่าจะมีโอกาสดีๆ เข้ามา",
                advice: "เตรียมตัวให้พร้อมสำหรับโอกาสที่จะมา อย่าปล่อยให้พลาด",
                lucky: "สีเขียว, ใบโพธิ์, เลข 3"
            }
        ]
    },
    weird: {
        keywords: ['บิน', 'สัตว์', 'เวทมนตร์', 'แปลง', 'แปลก', 'มหัศจรรย์'],
        interpretations: [
            {
                title: "🦋 จินตนาการที่ไร้ขีดจำกัด",
                description: "ฝันแปลกๆ แสดงว่าคุณมีความคิดสร้างสรรค์สูง และกำลังต้องการความเปลี่ยนแปลง",
                advice: "ลองทำอะไรใหม่ๆ ที่ไม่เคยทำ ความคิดสร้างสรรค์จะนำพาคุณไปสู่สิ่งดีๆ",
                lucky: "สีม่วง, การวาดรูป, เลข 6"
            },
            {
                title: "🌟 พลังแห่งการเปลี่ยนแปลง",
                description: "ฝันว่าตัวเองเปลี่ยนเป็นอย่างอื่น หมายถึงคุณพร้อมสำหรับการเปลี่ยนแปลงในชีวิต",
                advice: "อย่ากลัวการเปลี่ยนแปลง มันจะทำให้คุณเติบโตและแข็งแกร่งขึ้น",
                lucky: "สีรุ้ง, ผีเสื้อ, เลข 4"
            }
        ]
    }
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    console.log('DreamVibe loading...');
    initializeApp();
});

function initializeApp() {
    console.log('Initializing app...');
    
    // Check if user is logged in
    checkLoginStatus();
    
    // Animate user count
    animateUserCount();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update trending dreams
    updateTrendingDreams();
    
    // Initialize sections
    initializeSections();
    
    console.log('App initialized successfully!');
}

function animateUserCount() {
    const countElement = document.getElementById('users-count');
    if (!countElement) return;
    
    const targetCount = 127439;
    let currentCount = 120000;
    
    const increment = () => {
        if (currentCount < targetCount) {
            currentCount += Math.floor(Math.random() * 100) + 50;
            countElement.textContent = currentCount.toLocaleString();
            setTimeout(increment, 100);
        } else {
            countElement.textContent = targetCount.toLocaleString();
        }
    };
    
    increment();
}

// User Authentication Functions
function checkLoginStatus() {
    const savedUser = localStorage.getItem('dreamvibe_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
        showUserInterface();
        loadUserData();
    } else {
        showGuestInterface();
    }
}

function showLogin() {
    console.log('Opening login modal...');
    const authModal = document.getElementById('auth-modal');
    const authContent = document.getElementById('auth-form-content');
    
    if (!authModal || !authContent) {
        console.error('Auth modal elements not found');
        return;
    }
    
    authContent.innerHTML = `
        <div class="auth-form">
            <h3>🌙 เข้าสู่ระบบ</h3>
            <div class="form-group">
                <label>อีเมล:</label>
                <input type="email" id="login-email" placeholder="your@email.com">
            </div>
            <div class="form-group">
                <label>รหัสผ่าน:</label>
                <input type="password" id="login-password" placeholder="••••••••">
            </div>
            <button class="form-submit" onclick="performLogin()">เข้าสู่ระบบ</button>
            <p>ยังไม่มีบัญชี? <span class="form-switch" onclick="showRegister()">สมัครสมาชิก</span></p>
        </div>
    `;
    
    authModal.style.display = 'block';
}

function showRegister() {
    console.log('Opening register modal...');
    const authModal = document.getElementById('auth-modal');
    const authContent = document.getElementById('auth-form-content');
    
    if (!authModal || !authContent) {
        console.error('Auth modal elements not found');
        return;
    }
    
    authContent.innerHTML = `
        <div class="auth-form">
            <h3>✨ สมัครสมาชิก</h3>
            <div class="form-group">
                <label>ชื่อผู้ใช้:</label>
                <input type="text" id="register-username" placeholder="DreamExplorer">
            </div>
            <div class="form-group">
                <label>อีเมล:</label>
                <input type="email" id="register-email" placeholder="your@email.com">
            </div>
            <div class="form-group">
                <label>รหัสผ่าน:</label>
                <input type="password" id="register-password" placeholder="••••••••">
            </div>
            <button class="form-submit" onclick="performRegister()">สมัครสมาชิก</button>
            <p>มีบัญชีแล้ว? <span class="form-switch" onclick="showLogin()">เข้าสู่ระบบ</span></p>
        </div>
    `;
    
    authModal.style.display = 'block';
}

function performLogin() {
    console.log('Performing login...');
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showToast('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
        return;
    }
    
    // Simulate login
    currentUser = {
        id: Date.now(),
        username: 'DreamExplorer',
        email: email,
        joinDate: new Date(),
        level: 5,
        points: 1250,
        dreamsAnalyzed: 23
    };
    
    localStorage.setItem('dreamvibe_user', JSON.stringify(currentUser));
    isLoggedIn = true;
    
    closeAuthModal();
    showUserInterface();
    showToast('เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับกลับ', 'success');
}

function performRegister() {
    console.log('Performing registration...');
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    if (!username || !email || !password) {
        showToast('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
        return;
    }
    
    // Simulate registration
    currentUser = {
        id: Date.now(),
        username: username,
        email: email,
        joinDate: new Date(),
        level: 1,
        points: 0,
        dreamsAnalyzed: 0
    };
    
    localStorage.setItem('dreamvibe_user', JSON.stringify(currentUser));
    isLoggedIn = true;
    
    closeAuthModal();
    showUserInterface();
    showToast('สมัครสมาชิกสำเร็จ! ยินดีต้อนรับสู่ DreamVibe', 'success');
}

function logout() {
    localStorage.removeItem('dreamvibe_user');
    localStorage.removeItem('dreamvibe_dreams');
    currentUser = null;
    isLoggedIn = false;
    userDreams = [];
    
    showGuestInterface();
    showToast('ออกจากระบบแล้ว', 'success');
}

function closeAuthModal() {
    const authModal = document.getElementById('auth-modal');
    if (authModal) {
        authModal.style.display = 'none';
    }
}

// UI State Management
function showUserInterface() {
    const authSection = document.getElementById('auth-section');
    const userProfile = document.getElementById('user-profile');
    const bottomNav = document.getElementById('bottom-nav');
    
    if (authSection) authSection.style.display = 'none';
    if (userProfile) userProfile.style.display = 'block';
    if (bottomNav) bottomNav.style.display = 'flex';
    
    updateUserProfile();
}

function showGuestInterface() {
    const authSection = document.getElementById('auth-section');
    const userProfile = document.getElementById('user-profile');
    const bottomNav = document.getElementById('bottom-nav');
    
    if (authSection) authSection.style.display = 'block';
    if (userProfile) userProfile.style.display = 'none';
    if (bottomNav) bottomNav.style.display = 'none';
    
    // Hide all user-only sections
    const dreamHistory = document.getElementById('dream-history');
    const aiChatbot = document.getElementById('ai-chatbot');
    const gamification = document.getElementById('gamification');
    
    if (dreamHistory) dreamHistory.style.display = 'none';
    if (aiChatbot) aiChatbot.style.display = 'none';
    if (gamification) gamification.style.display = 'none';
}

function updateUserProfile() {
    if (!currentUser) return;
    
    const username = document.getElementById('username');
    const dreamsAnalyzed = document.getElementById('dreams-analyzed');
    const userPointsEl = document.getElementById('user-points');
    const memberDays = document.getElementById('member-days');
    
    if (username) username.textContent = currentUser.username;
    if (dreamsAnalyzed) dreamsAnalyzed.textContent = currentUser.dreamsAnalyzed;
    if (userPointsEl) userPointsEl.textContent = currentUser.points.toLocaleString();
    
    if (memberDays) {
        const joinDate = new Date(currentUser.joinDate);
        const daysSinceJoin = Math.floor((new Date() - joinDate) / (1000 * 60 * 60 * 24));
        memberDays.textContent = daysSinceJoin;
    }
}

// Dream Analysis Functions
function analyzeDream(dreamText) {
    console.log('Analyzing dream:', dreamText);
    const analyzeBtn = document.getElementById('analyze-btn');
    if (!analyzeBtn) return;
    
    const originalText = analyzeBtn.innerHTML;
    
    // Show loading
    analyzeBtn.innerHTML = '<div class="loading"></div> กำลังวิเคราะห์...';
    analyzeBtn.disabled = true;

    // Simulate AI processing
    setTimeout(() => {
        const result = interpretDream(dreamText);
        showResult(result);
        
        // Reset button
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
    }, 2000 + Math.random() * 2000);
}

function interpretDream(dreamText) {
    const text = dreamText.toLowerCase();
    let bestMatch = null;
    let maxScore = 0;

    // Find best matching category
    for (const [category, data] of Object.entries(dreamDatabase)) {
        let score = 0;
        data.keywords.forEach(keyword => {
            if (text.includes(keyword)) {
                score += keyword.length;
            }
        });
        
        if (score > maxScore) {
            maxScore = score;
            bestMatch = category;
        }
    }

    // If no match found, use random category
    if (!bestMatch) {
        const categories = Object.keys(dreamDatabase);
        bestMatch = categories[Math.floor(Math.random() * categories.length)];
    }

    // Get random interpretation from matched category
    const interpretations = dreamDatabase[bestMatch].interpretations;
    const randomInterpretation = interpretations[Math.floor(Math.random() * interpretations.length)];

    return {
        category: bestMatch,
        ...randomInterpretation,
        dreamText: dreamText
    };
}

function showCategoryResult(category) {
    console.log('Showing category result:', category);
    const data = dreamDatabase[category];
    if (!data) return;
    
    const randomInterpretation = data.interpretations[Math.floor(Math.random() * data.interpretations.length)];
    
    showResult({
        category: category,
        ...randomInterpretation,
        dreamText: `ฝันประเภท: ${getCategoryName(category)}`
    });
}

function getCategoryName(category) {
    const names = {
        love: 'เรื่องรัก',
        nightmare: 'ฝันร้าย',
        success: 'ความสำเร็จ',
        weird: 'ฝันแปลกๆ'
    };
    return names[category] || 'ทั่วไป';
}

function showResult(result) {
    console.log('Showing result:', result);
    const modal = document.getElementById('result-modal');
    const content = document.getElementById('result-content');
    
    if (!modal || !content) {
        console.error('Result modal elements not found');
        return;
    }
    
    const accuracy = 85 + Math.floor(Math.random() * 10);
    const shareUrl = `https://dreamvibe.com/share/${Math.random().toString(36).substr(2, 9)}`;
    
    content.innerHTML = `
        <div class="result-header">
            <h2>${result.title}</h2>
            <div class="accuracy">ความแม่นยำ: ${accuracy}%</div>
        </div>
        
        <div class="result-body">
            <div class="dream-summary">
                <h3>📝 ฝันของคุณ:</h3>
                <p>"${result.dreamText.substring(0, 100)}${result.dreamText.length > 100 ? '...' : ''}"</p>
            </div>
            
            <div class="interpretation">
                <h3>🔮 ความหมาย:</h3>
                <p>${result.description}</p>
            </div>
            
            <div class="advice">
                <h3>💡 คำแนะนำ:</h3>
                <p>${result.advice}</p>
            </div>
            
            <div class="lucky-items">
                <h3>🍀 สิ่งที่จะนำโชค:</h3>
                <p>${result.lucky}</p>
            </div>
            
            <div class="result-actions">
                <button class="share-btn" onclick="shareResult('${shareUrl}')">
                    <i class="fas fa-share"></i> แชร์ผลทำนาย
                </button>
                <button class="save-btn" onclick="saveDream()">
                    <i class="fas fa-bookmark"></i> บันทึกฝัน
                </button>
            </div>
        </div>
        
        <div class="related-dreams">
            <h3>🔥 คนอื่นที่ฝันคล้ายกัน:</h3>
            <div class="related-stats">
                <span>📊 ${Math.floor(Math.random() * 500) + 100} คนฝันแบบนี้ในสัปดาห์นี้</span>
                <span>⭐ เรทติ้งความแม่นยำ: 4.${Math.floor(Math.random() * 3) + 7}/5</span>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function shareResult(url) {
    if (navigator.share) {
        navigator.share({
            title: 'DreamVibe - ผลทำนายฝันของฉัน',
            text: 'มาดูผลทำนายฝันของฉันใน DreamVibe กัน!',
            url: url
        });
    } else {
        navigator.clipboard.writeText(url).then(() => {
            showToast('คัดลอกลิงก์แล้ว! ไปแชร์ให้เพื่อนดูกัน', 'success');
        });
    }
}

function saveDream() {
    showToast('บันทึกฝันเรียบร้อย! ดูได้ในหน้าประวัติฝัน', 'success');
}

function updateTrendingDreams() {
    const trendingContainer = document.querySelector('.trending-dreams');
    if (!trendingContainer) return;
    
    const trendingDreams = [
        "ฝันว่าได้เจอไอดอล",
        "ฝันว่าสอบตก", 
        "ฝันว่าแฟนนอกใจ",
        "ฝันว่าได้เงินล้าน",
        "ฝันว่าบินได้",
        "ฝันว่าถูกผีไล่"
    ];
    
    const shuffled = [...trendingDreams].sort(() => 0.5 - Math.random());
    
    trendingContainer.innerHTML = shuffled.slice(0, 3).map((dream, index) => `
        <div class="trending-item">
            <span class="trend-rank">#${index + 1}</span>
            <span class="trend-text">${dream}</span>
            <span class="trend-count">${(Math.random() * 2 + 1).toFixed(1)}k คน</span>
        </div>
    `).join('');
}

// Navigation Functions
function initializeSections() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            switchSection(section);
        });
    });
}

function switchSection(sectionName) {
    if (!isLoggedIn && sectionName !== 'home') {
        showToast('กรุณาเข้าสู่ระบบก่อน', 'warning');
        return;
    }
    
    // Hide all sections
    const sections = ['dream-history', 'ai-chatbot', 'gamification'];
    sections.forEach(section => {
        const el = document.getElementById(section);
        if (el) el.style.display = 'none';
    });
    
    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    switch(sectionName) {
        case 'home':
            break;
        case 'history':
            const historyEl = document.getElementById('dream-history');
            if (historyEl) historyEl.style.display = 'block';
            break;
        case 'chat':
            const chatEl = document.getElementById('ai-chatbot');
            if (chatEl) chatEl.style.display = 'block';
            break;
        case 'games':
            const gamesEl = document.getElementById('gamification');
            if (gamesEl) gamesEl.style.display = 'block';
            break;
        case 'profile':
            break;
    }
    
    // Update active nav item
    const activeNav = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }
    
    currentSection = sectionName;
}

// Utility Functions
function showToast(message, type = 'success') {
    console.log('Toast:', message, type);
    const toast = document.getElementById('toast');
    if (!toast) {
        console.error('Toast element not found');
        return;
    }
    
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function loadUserData() {
    // Load user data if needed
}

// Event Listeners Setup
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    const dreamText = document.getElementById('dream-text');
    const analyzeBtn = document.getElementById('analyze-btn');
    const charCount = document.querySelector('.char-count');
    const categoryCards = document.querySelectorAll('.category-card');
    const modal = document.getElementById('result-modal');
    const closeBtn = document.querySelector('.close');

    // Character counter
    if (dreamText && charCount) {
        dreamText.addEventListener('input', function() {
            const count = this.value.length;
            charCount.textContent = `${count}/1000`;
            
            if (count > 800) {
                charCount.style.color = '#ff6b6b';
            } else {
                charCount.style.color = '#666';
            }
        });
    }

    // Analyze button
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function() {
            const dreamContent = dreamText ? dreamText.value.trim() : '';
            if (dreamContent.length < 10) {
                showToast('กรุณาเล่าฝันให้ละเอียดหน่อยนะ (อย่างน้อย 10 ตัวอักษร)', 'warning');
                return;
            }
            analyzeDream(dreamContent);
        });
    }

    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            showCategoryResult(category);
        });
    });

    // Modal close
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (modal) modal.style.display = 'none';
        });
    }

    // Window click events
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        const authModal = document.getElementById('auth-modal');
        if (event.target === authModal) {
            closeAuthModal();
        }
    });
    
    // Initialize chatbot
    initializeChatbot();
    
    console.log('Event listeners set up successfully!');
}

// Settings and Theme Functions (simplified)
function toggleSettings() {
    const settingsPanel = document.getElementById('settings-panel');
    if (settingsPanel) {
        settingsPanel.classList.toggle('open');
    }
}

function closeSettings() {
    const settingsPanel = document.getElementById('settings-panel');
    if (settingsPanel) {
        settingsPanel.classList.remove('open');
    }
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dreamvibe_theme', theme);
    
    // Update theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === theme) {
            btn.classList.add('active');
        }
    });
}

function toggleVoiceInput() {
    const voiceInput = document.getElementById('voice-input');
    if (voiceInput) {
        if (voiceInput.style.display === 'none' || !voiceInput.style.display) {
            voiceInput.style.display = 'flex';
        } else {
            voiceInput.style.display = 'none';
        }
    }
}

function closeVoiceInput() {
    const voiceInput = document.getElementById('voice-input');
    if (voiceInput) {
        voiceInput.style.display = 'none';
    }
}

// AI Chatbot Functions
function initializeChatbot() {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendChatMessage);
    }
}

function sendChatMessage() {
    const chatInput = document.getElementById('chat-input');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    console.log('Sending chat message:', message);
    
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 1000 + Math.random() * 2000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `${sender}-message`;
    
    const avatar = sender === 'bot' ? '🤖' : '👤';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">${message}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateChatbotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    const responses = {
        greetings: [
            "สวัสดี! มีฝันอะไรอยากถามไหม?",
            "หวัดดี! พร้อมช่วยตีความฝันแล้ว",
            "สวัสดีครับ! เล่าฝันมาให้ฟังสิ"
        ],
        dreamQuestions: [
            "ฝันนี้น่าสนใจมาก! คุณรู้สึกยังไงในฝัน?",
            "เล่าให้ฟังหน่อยว่าในฝันมีอะไรเกิดขึ้นบ้าง",
            "ฝันแบบนี้มักจะมีความหมายลึกๆ นะ"
        ],
        advice: [
            "ลองสังเกตรูปแบบฝันของคุณดูนะ อาจจะมีข้อความที่จิตใต้สำนึกส่งมา",
            "การจดบันทึกฝันจะช่วยให้เข้าใจตัวเองมากขึ้น",
            "ฝันเป็นการสะท้อนความรู้สึกและประสบการณ์ในชีวิตจริง"
        ]
    };
    
    if (message.includes('สวัสดี') || message.includes('หวัดดี') || message.includes('ดี')) {
        return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
    }
    
    if (message.includes('ฝัน') || message.includes('ทำนาย')) {
        return responses.dreamQuestions[Math.floor(Math.random() * responses.dreamQuestions.length)];
    }
    
    if (message.includes('ช่วย') || message.includes('แนะนำ')) {
        return responses.advice[Math.floor(Math.random() * responses.advice.length)];
    }
    
    // Default responses
    const defaultResponses = [
        "น่าสนใจมาก! เล่าให้ฟังเพิ่มเติมหน่อย",
        "ฉันเข้าใจแล้ว มีอะไรอยากถามเพิ่มเติมไหม?",
        "เรื่องนี้เกี่ยวข้องกับจิตใต้สำนึกของคุณนะ",
        "ลองสังเกตรูปแบบในฝันของคุณดูสิ",
        "ฝันนี้อาจจะสื่อถึงความรู้สึกลึกๆ ของคุณ",
        "มีอะไรในชีวิตจริงที่เกี่ยวข้องกับฝันนี้ไหม?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Voice Recognition Functions
let recognition = null;
let isRecording = false;

function initializeVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'th-TH';
        
        recognition.onresult = function(event) {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            const transcriptEl = document.getElementById('voice-transcript');
            if (transcriptEl) {
                transcriptEl.textContent = transcript;
            }
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            stopVoiceRecording();
            showToast('เกิดข้อผิดพลาดในการบันทึกเสียง: ' + event.error, 'error');
        };
        
        recognition.onend = function() {
            stopVoiceRecording();
        };
        
        console.log('Voice recognition initialized');
        return true;
    } else {
        console.log('Voice recognition not supported');
        return false;
    }
}

function startVoiceRecording() {
    if (!recognition) {
        if (!initializeVoiceRecognition()) {
            showToast('เบราว์เซอร์ไม่รองรับ Voice Recognition', 'error');
            return;
        }
    }
    
    // Request microphone permission first
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(() => {
                console.log('Microphone permission granted');
                startRecording();
            })
            .catch((error) => {
                console.error('Microphone permission denied:', error);
                showToast('กรุณาอนุญาตการใช้ไมโครโฟน', 'error');
            });
    } else {
        // Try to start recording anyway
        startRecording();
    }
}

function startRecording() {
    try {
        isRecording = true;
        const voiceBtn = document.getElementById('voice-btn');
        const voiceStatus = document.getElementById('voice-status-text') || document.getElementById('voice-status');
        const voiceTranscript = document.getElementById('voice-transcript');
        
        if (voiceBtn) {
            voiceBtn.classList.add('recording');
            voiceBtn.innerHTML = '<i class="fas fa-stop"></i> หยุดบันทึก';
        }
        
        if (voiceStatus) {
            voiceStatus.textContent = 'กำลังฟัง... พูดได้เลย';
        }
        
        if (voiceTranscript) {
            voiceTranscript.textContent = '';
        }
        
        recognition.start();
        console.log('Voice recording started');
        showToast('เริ่มบันทึกเสียงแล้ว', 'success');
        
    } catch (error) {
        console.error('Error starting voice recording:', error);
        showToast('ไม่สามารถเริ่มบันทึกเสียงได้', 'error');
        stopVoiceRecording();
    }
}

function stopVoiceRecording() {
    if (!isRecording) return;
    
    isRecording = false;
    const voiceBtn = document.getElementById('voice-btn');
    const voiceStatus = document.getElementById('voice-status-text') || document.getElementById('voice-status');
    
    if (voiceBtn) {
        voiceBtn.classList.remove('recording');
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> เริ่มบันทึกเสียง';
    }
    
    if (voiceStatus) {
        voiceStatus.textContent = 'บันทึกเสร็จแล้ว';
    }
    
    if (recognition) {
        recognition.stop();
    }
    
    const transcript = document.getElementById('voice-transcript');
    if (transcript && transcript.textContent.trim()) {
        const voiceActions = document.querySelector('.voice-actions');
        if (voiceActions) {
            voiceActions.style.display = 'flex';
        }
    }
    
    console.log('Voice recording stopped');
    showToast('หยุดบันทึกเสียงแล้ว', 'success');
}

function toggleVoiceRecording() {
    console.log('Toggle voice recording, currently recording:', isRecording);
    if (isRecording) {
        stopVoiceRecording();
    } else {
        startVoiceRecording();
    }
}

function useVoiceTranscript() {
    const transcript = document.getElementById('voice-transcript');
    const dreamText = document.getElementById('dream-text');
    
    if (transcript && dreamText) {
        const text = transcript.textContent;
        dreamText.value = text;
        
        // Update character count
        const charCount = document.querySelector('.char-count');
        if (charCount) {
            charCount.textContent = `${text.length}/1000`;
        }
        
        closeVoiceInput();
        showToast('นำข้อความมาใช้แล้ว', 'success');
    }
}

function clearVoiceTranscript() {
    const transcript = document.getElementById('voice-transcript');
    const voiceStatus = document.getElementById('voice-status-text') || document.getElementById('voice-status');
    const voiceActions = document.querySelector('.voice-actions');
    
    if (transcript) {
        transcript.textContent = '';
    }
    
    if (voiceActions) {
        voiceActions.style.display = 'none';
    }
    
    if (voiceStatus) {
        voiceStatus.textContent = 'กดปุ่มแล้วเล่าฝันของคุณ';
    }
}

// Enhanced toggleVoiceInput function
function toggleVoiceInput() {
    console.log('Toggle voice input');
    const voiceInput = document.getElementById('voice-input');
    if (voiceInput) {
        if (voiceInput.style.display === 'none' || !voiceInput.style.display) {
            voiceInput.style.display = 'flex';
            // Initialize voice recognition when opening
            if (!recognition) {
                initializeVoiceRecognition();
            }
        } else {
            closeVoiceInput();
        }
    } else {
        console.error('Voice input element not found');
        showToast('ไม่พบ Voice Input', 'error');
    }
}

function closeVoiceInput() {
    const voiceInput = document.getElementById('voice-input');
    if (voiceInput) {
        voiceInput.style.display = 'none';
    }
    if (isRecording) {
        stopVoiceRecording();
    }
}

// Make functions globally available
window.showLogin = showLogin;
window.showRegister = showRegister;
window.performLogin = performLogin;
window.performRegister = performRegister;
window.logout = logout;
window.closeAuthModal = closeAuthModal;
window.toggleSettings = toggleSettings;
window.closeSettings = closeSettings;
window.setTheme = setTheme;
window.toggleVoiceInput = toggleVoiceInput;
window.closeVoiceInput = closeVoiceInput;
window.shareResult = shareResult;
window.saveDream = saveDream;
window.sendChatMessage = sendChatMessage;
window.initializeChatbot = initializeChatbot;
window.toggleVoiceRecording = toggleVoiceRecording;
window.startVoiceRecording = startVoiceRecording;
window.stopVoiceRecording = stopVoiceRecording;
window.useVoiceTranscript = useVoiceTranscript;
window.clearVoiceTranscript = clearVoiceTranscript;

console.log('DreamVibe script loaded successfully!');