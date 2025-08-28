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

// Trending dreams data
const trendingDreams = [
    "ฝันว่าได้เจอไอดอล",
    "ฝันว่าสอบตก", 
    "ฝันว่าแฟนนอกใจ",
    "ฝันว่าได้เงินล้าน",
    "ฝันว่าบินได้",
    "ฝันว่าถูกผีไล่"
];

// AI Chatbot responses
const chatbotResponses = {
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

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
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
}

function animateUserCount() {
    const countElement = document.getElementById('users-count');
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

function setupEventListeners() {
    const dreamText = document.getElementById('dream-text');
    const analyzeBtn = document.getElementById('analyze-btn');
    const charCount = document.querySelector('.char-count');
    const categoryCards = document.querySelectorAll('.category-card');
    const modal = document.getElementById('result-modal');
    const closeBtn = document.querySelector('.close');

    // Character counter
    dreamText.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = `${count}/1000`;
        
        if (count > 800) {
            charCount.style.color = '#ff6b6b';
        } else {
            charCount.style.color = '#666';
        }
    });

    // Analyze button
    analyzeBtn.addEventListener('click', function() {
        const dreamContent = dreamText.value.trim();
        if (dreamContent.length < 10) {
            alert('กรุณาเล่าฝันให้ละเอียดหน่อยนะ (อย่างน้อย 10 ตัวอักษร)');
            return;
        }
        analyzeDream(dreamContent);
    });

    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            showCategoryResult(category);
        });
    });

    // Modal close
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function analyzeDream(dreamText) {
    const analyzeBtn = document.getElementById('analyze-btn');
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
    }, 2000 + Math.random() * 2000); // Random delay 2-4 seconds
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
                score += keyword.length; // Longer keywords get higher score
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
    const data = dreamDatabase[category];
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
    const modal = document.getElementById('result-modal');
    const content = document.getElementById('result-content');
    
    const accuracy = 85 + Math.floor(Math.random() * 10); // 85-94%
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
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(url).then(() => {
            alert('คัดลอกลิงก์แล้ว! ไปแชร์ให้เพื่อนดูกัน');
        });
    }
}

function saveDream() {
    // Simulate saving to local storage or user account
    alert('บันทึกฝันเรียบร้อย! ดูได้ในหน้าประวัติฝัน');
}

function updateTrendingDreams() {
    const trendingContainer = document.querySelector('.trending-dreams');
    const shuffled = [...trendingDreams].sort(() => 0.5 - Math.random());
    
    trendingContainer.innerHTML = shuffled.slice(0, 3).map((dream, index) => `
        <div class="trending-item">
            <span class="trend-rank">#${index + 1}</span>
            <span class="trend-text">${dream}</span>
            <span class="trend-count">${(Math.random() * 2 + 1).toFixed(1)}k คน</span>
        </div>
    `).join('');
}

// Add some CSS for the result modal content
const additionalCSS = `
.result-header {
    text-align: center;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 2px solid #f0f0f0;
}

.result-header h2 {
    font-size: 1.8rem;
    margin-bottom: 10px;
    color: #333;
}

.accuracy {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    display: inline-block;
    font-weight: 600;
}

.result-body > div {
    margin-bottom: 25px;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 10px;
}

.result-body h3 {
    margin-bottom: 10px;
    color: #333;
    font-size: 1.2rem;
}

.result-actions {
    display: flex;
    gap: 15px;
    justify-content: center;
    background: white !important;
    padding: 20px 0 !important;
}

.share-btn, .save-btn {
    padding: 12px 24px;
    border: none;
    border-radius: 25px;
    font-family: 'Kanit', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s;
}

.share-btn {
    background: #25D366;
    color: white;
}

.save-btn {
    background: #667eea;
    color: white;
}

.share-btn:hover, .save-btn:hover {
    transform: translateY(-2px);
}

.related-dreams {
    text-align: center;
    padding-top: 20px;
    border-top: 2px solid #f0f0f0;
}

.related-stats {
    display: flex;
    justify-content: space-around;
    margin-top: 15px;
    flex-wrap: wrap;
    gap: 10px;
}

.related-stats span {
    background: #e3f2fd;
    padding: 8px 16px;
    border-radius: 15px;
    font-size: 0.9rem;
    color: #1976d2;
}
`;

// Add the additional CSS to the page
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);
// 
User Authentication Functions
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
    const authModal = document.getElementById('auth-modal');
    const authContent = document.getElementById('auth-form-content');
    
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
    const authModal = document.getElementById('auth-modal');
    const authContent = document.getElementById('auth-form-content');
    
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
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        showToast('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
        return;
    }
    
    // Simulate login (in real app, this would be an API call)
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
    document.getElementById('auth-modal').style.display = 'none';
}

// UI State Management
function showUserInterface() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('user-profile').style.display = 'block';
    document.getElementById('bottom-nav').style.display = 'flex';
    
    updateUserProfile();
}

function showGuestInterface() {
    document.getElementById('auth-section').style.display = 'block';
    document.getElementById('user-profile').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    
    // Hide all user-only sections
    document.getElementById('dream-history').style.display = 'none';
    document.getElementById('ai-chatbot').style.display = 'none';
    document.getElementById('gamification').style.display = 'none';
}

function updateUserProfile() {
    if (!currentUser) return;
    
    document.getElementById('username').textContent = currentUser.username;
    document.getElementById('dreams-analyzed').textContent = currentUser.dreamsAnalyzed;
    document.getElementById('user-points').textContent = currentUser.points.toLocaleString();
    
    const joinDate = new Date(currentUser.joinDate);
    const daysSinceJoin = Math.floor((new Date() - joinDate) / (1000 * 60 * 60 * 24));
    document.getElementById('member-days').textContent = daysSinceJoin;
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
        document.getElementById(section).style.display = 'none';
    });
    
    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    switch(sectionName) {
        case 'home':
            // Home is always visible
            break;
        case 'history':
            document.getElementById('dream-history').style.display = 'block';
            loadDreamHistory();
            break;
        case 'chat':
            document.getElementById('ai-chatbot').style.display = 'block';
            break;
        case 'games':
            document.getElementById('gamification').style.display = 'block';
            break;
        case 'profile':
            // Profile is always visible when logged in
            break;
    }
    
    // Update active nav item
    const activeNav = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }
    
    currentSection = sectionName;
}

// Dream History Functions
function loadDreamHistory() {
    const savedDreams = localStorage.getItem('dreamvibe_dreams');
    if (savedDreams) {
        userDreams = JSON.parse(savedDreams);
    }
    
    displayDreamHistory();
}

function displayDreamHistory(filter = 'all') {
    const historyList = document.getElementById('history-list');
    let filteredDreams = userDreams;
    
    if (filter !== 'all') {
        filteredDreams = userDreams.filter(dream => dream.category === filter);
    }
    
    if (filteredDreams.length === 0) {
        historyList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-moon" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
                <p>ยังไม่มีประวัติฝัน</p>
                <p>ลองทำนายฝันดูสิ!</p>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = filteredDreams.map(dream => `
        <div class="history-item">
            <div class="history-item-header">
                <span class="history-date">${new Date(dream.date).toLocaleDateString('th-TH')}</span>
                <span class="history-category">${getCategoryName(dream.category)}</span>
            </div>
            <h4>${dream.title}</h4>
            <p>${dream.dreamText.substring(0, 100)}${dream.dreamText.length > 100 ? '...' : ''}</p>
            <div style="margin-top: 10px;">
                <small style="color: #666;">ความแม่นยำ: ${dream.accuracy}%</small>
            </div>
        </div>
    `).join('');
}

function saveDreamToHistory(dreamData) {
    if (!isLoggedIn) return;
    
    const dreamRecord = {
        id: Date.now(),
        date: new Date(),
        ...dreamData
    };
    
    userDreams.unshift(dreamRecord);
    localStorage.setItem('dreamvibe_dreams', JSON.stringify(userDreams));
    
    // Update user stats
    currentUser.dreamsAnalyzed++;
    currentUser.points += 10;
    localStorage.setItem('dreamvibe_user', JSON.stringify(currentUser));
    updateUserProfile();
}

// AI Chatbot Functions
function initializeChatbot() {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
    
    sendBtn.addEventListener('click', sendChatMessage);
}

function sendChatMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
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
    
    if (message.includes('สวัสดี') || message.includes('หวัดดี') || message.includes('ดี')) {
        return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
    }
    
    if (message.includes('ฝัน') || message.includes('ทำนาย')) {
        return chatbotResponses.dreamQuestions[Math.floor(Math.random() * chatbotResponses.dreamQuestions.length)];
    }
    
    if (message.includes('ช่วย') || message.includes('แนะนำ')) {
        return chatbotResponses.advice[Math.floor(Math.random() * chatbotResponses.advice.length)];
    }
    
    // Default responses
    const defaultResponses = [
        "น่าสนใจมาก! เล่าให้ฟังเพิ่มเติมหน่อย",
        "ฉันเข้าใจแล้ว มีอะไรอยากถามเพิ่มเติมไหม?",
        "เรื่องนี้เกี่ยวข้องกับจิตใต้สำนึกของคุณนะ",
        "ลองสังเกตรูปแบบในฝันของคุณดูสิ"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Gamification Functions
function updateChallengeProgress(challengeType) {
    // This would update challenge progress in a real app
    console.log(`Challenge progress updated: ${challengeType}`);
}

// Utility Functions
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function loadUserData() {
    loadDreamHistory();
}

// Update existing functions to work with new features
function setupEventListeners() {
    const dreamText = document.getElementById('dream-text');
    const analyzeBtn = document.getElementById('analyze-btn');
    const charCount = document.querySelector('.char-count');
    const categoryCards = document.querySelectorAll('.category-card');
    const modal = document.getElementById('result-modal');
    const closeBtn = document.querySelector('.close');
    const filterBtns = document.querySelectorAll('.filter-btn');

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
            const dreamContent = dreamText.value.trim();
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
            modal.style.display = 'none';
        });
    }

    // Window click events
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        if (event.target === document.getElementById('auth-modal')) {
            closeAuthModal();
        }
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayDreamHistory(this.dataset.filter);
        });
    });

    // Initialize chatbot
    initializeChatbot();
    
    // Setup enhanced event listeners
    setupEnhancedEventListeners();
}

// Update showResult function to save dreams
function showResult(result) {
    const modal = document.getElementById('result-modal');
    const content = document.getElementById('result-content');
    
    const accuracy = 85 + Math.floor(Math.random() * 10); // 85-94%
    const shareUrl = `https://dreamvibe.com/share/${Math.random().toString(36).substr(2, 9)}`;
    
    // Save to history if logged in
    if (isLoggedIn) {
        saveDreamToHistory({
            ...result,
            accuracy: accuracy
        });
    }
    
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
                ${isLoggedIn ? '<button class="save-btn" onclick="showToast(\'บันทึกแล้ว!\', \'success\')"><i class="fas fa-bookmark"></i> บันทึกแล้ว</button>' : '<button class="save-btn" onclick="showToast(\'เข้าสู่ระบบเพื่อบันทึกฝัน\', \'warning\')"><i class="fas fa-bookmark"></i> บันทึกฝัน</button>'}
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
    
    // Update challenge progress
    if (isLoggedIn) {
        updateChallengeProgress('dream_analysis');
    }
}

// Update shareResult function
function shareResult(url) {
    if (navigator.share) {
        navigator.share({
            title: 'DreamVibe - ผลทำนายฝันของฉัน',
            text: 'มาดูผลทำนายฝันของฉันใน DreamVibe กัน! 🌙✨',
            url: url
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(url).then(() => {
            showToast('คัดลอกลิงก์แล้ว! ไปแชร์ให้เพื่อนดูกัน', 'success');
        });
    }
    
    // Update challenge progress
    if (isLoggedIn) {
        updateChallengeProgress('share');
    }
}//
 Enhanced Features - Theme, Voice, Sound, Notifications
let currentTheme = 'light';
let soundEnabled = true;
let notificationsEnabled = false;
let voiceEnabled = false;
let isRecording = false;
let recognition = null;

// Initialize enhanced features
function initializeEnhancedFeatures() {
    initializeTheme();
    initializeSounds();
    initializeVoiceRecognition();
    initializeNotifications();
    setupEnhancedEventListeners();
}

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('dreamvibe_theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dreamvibe_theme', theme);
    
    // Update theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.theme === theme) {
            btn.classList.add('active');
        }
    });
    
    playSound('click');
}

// Sound Management
function initializeSounds() {
    const soundSetting = localStorage.getItem('dreamvibe_sound');
    soundEnabled = soundSetting !== 'false';
    document.getElementById('sound-enabled').checked = soundEnabled;
}

function playSound(type) {
    if (!soundEnabled) return;
    
    const audio = document.getElementById(`${type}-sound`);
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {
            // Ignore audio play errors
        });
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    localStorage.setItem('dreamvibe_sound', soundEnabled);
    showToast(soundEnabled ? 'เปิดเสียงแล้ว' : 'ปิดเสียงแล้ว', 'success');
}

// Voice Recognition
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
            document.getElementById('voice-transcript').textContent = transcript;
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            stopVoiceRecording();
            showToast('เกิดข้อผิดพลาดในการบันทึกเสียง', 'error');
        };
        
        recognition.onend = function() {
            stopVoiceRecording();
        };
        
        voiceEnabled = true;
        document.getElementById('voice-enabled').checked = true;
    } else {
        voiceEnabled = false;
        document.getElementById('voice-enabled').checked = false;
        document.getElementById('voice-enabled').disabled = true;
    }
}

function startVoiceRecording() {
    if (!recognition || !voiceEnabled) {
        showToast('Voice recognition ไม่รองรับในเบราว์เซอร์นี้', 'error');
        return;
    }
    
    isRecording = true;
    document.getElementById('voice-btn').classList.add('recording');
    document.getElementById('voice-btn').innerHTML = '<i class="fas fa-stop"></i> หยุดบันทึก';
    document.getElementById('voice-status').textContent = 'กำลังฟัง... พูดได้เลย';
    document.getElementById('voice-transcript').textContent = '';
    
    recognition.start();
    playSound('click');
}

function stopVoiceRecording() {
    if (!isRecording) return;
    
    isRecording = false;
    document.getElementById('voice-btn').classList.remove('recording');
    document.getElementById('voice-btn').innerHTML = '<i class="fas fa-microphone"></i> เริ่มบันทึกเสียง';
    document.getElementById('voice-status').textContent = 'บันทึกเสร็จแล้ว';
    
    if (recognition) {
        recognition.stop();
    }
    
    const transcript = document.getElementById('voice-transcript').textContent;
    if (transcript.trim()) {
        document.querySelector('.voice-actions').style.display = 'flex';
    }
    
    playSound('success');
}

function toggleVoiceRecording() {
    if (isRecording) {
        stopVoiceRecording();
    } else {
        startVoiceRecording();
    }
}

function useVoiceTranscript() {
    const transcript = document.getElementById('voice-transcript').textContent;
    document.getElementById('dream-text').value = transcript;
    document.querySelector('.char-count').textContent = `${transcript.length}/1000`;
    closeVoiceInput();
    showToast('นำข้อความมาใช้แล้ว', 'success');
}

function clearVoiceTranscript() {
    document.getElementById('voice-transcript').textContent = '';
    document.querySelector('.voice-actions').style.display = 'none';
    document.getElementById('voice-status').textContent = 'กดปุ่มแล้วเล่าฝันของคุณ';
}

// Notifications
function initializeNotifications() {
    if ('Notification' in window) {
        const permission = Notification.permission;
        notificationsEnabled = permission === 'granted';
        document.getElementById('notifications-enabled').checked = notificationsEnabled;
        
        if (permission === 'default') {
            showNotificationPermissionRequest();
        }
    } else {
        document.getElementById('notifications-enabled').disabled = true;
    }
}

function showNotificationPermissionRequest() {
    const permissionDiv = document.createElement('div');
    permissionDiv.className = 'notification-permission';
    permissionDiv.innerHTML = `
        <span>🔔 อนุญาตให้ DreamVibe ส่งการแจ้งเตือนไหม?</span>
        <button onclick="requestNotificationPermission()">อนุญาต</button>
        <button onclick="dismissNotificationRequest()" class="secondary">ไม่ใช่ตอนนี้</button>
    `;
    document.body.appendChild(permissionDiv);
    
    setTimeout(() => {
        if (document.body.contains(permissionDiv)) {
            document.body.removeChild(permissionDiv);
        }
    }, 10000);
}

function requestNotificationPermission() {
    Notification.requestPermission().then(permission => {
        notificationsEnabled = permission === 'granted';
        document.getElementById('notifications-enabled').checked = notificationsEnabled;
        dismissNotificationRequest();
        
        if (notificationsEnabled) {
            showToast('เปิดการแจ้งเตือนแล้ว', 'success');
            sendNotification('DreamVibe', 'ยินดีต้อนรับ! เราจะแจ้งเตือนเมื่อมีฟีเจอร์ใหม่', '🌙');
        }
    });
}

function dismissNotificationRequest() {
    const permissionDiv = document.querySelector('.notification-permission');
    if (permissionDiv) {
        document.body.removeChild(permissionDiv);
    }
}

function sendNotification(title, body, icon = '🌙') {
    if (!notificationsEnabled || Notification.permission !== 'granted') return;
    
    const notification = new Notification(title, {
        body: body,
        icon: `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${icon}</text></svg>`,
        badge: `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🌙</text></svg>`
    });
    
    setTimeout(() => notification.close(), 5000);
}

// UI Controls
function toggleSettings() {
    const settingsPanel = document.getElementById('settings-panel');
    settingsPanel.classList.toggle('open');
    playSound('click');
}

function closeSettings() {
    document.getElementById('settings-panel').classList.remove('open');
    playSound('click');
}

function toggleVoiceInput() {
    const voiceInput = document.getElementById('voice-input');
    if (voiceInput.style.display === 'none' || !voiceInput.style.display) {
        voiceInput.style.display = 'flex';
        playSound('click');
    } else {
        closeVoiceInput();
    }
}

function closeVoiceInput() {
    document.getElementById('voice-input').style.display = 'none';
    if (isRecording) {
        stopVoiceRecording();
    }
}

// Enhanced Social Sharing
function showEnhancedSharing(result) {
    const socialSharing = document.getElementById('social-sharing');
    const preview = document.getElementById('sharing-preview');
    
    preview.innerHTML = `
        <div class="share-preview-card">
            <h4>${result.title}</h4>
            <p>"${result.dreamText.substring(0, 80)}..."</p>
            <div class="share-stats">
                <span>🔮 DreamVibe</span>
                <span>⭐ ${85 + Math.floor(Math.random() * 10)}% แม่นยำ</span>
            </div>
        </div>
    `;
    
    socialSharing.style.display = 'flex';
    playSound('click');
}

function shareToSocial(platform, result) {
    const text = `ฉันได้ทำนายฝันใน DreamVibe แล้ว! ${result.title} 🌙✨`;
    const url = `https://dreamvibe.com/share/${Math.random().toString(36).substr(2, 9)}`;
    
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        line: `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    } else if (platform === 'copy') {
        navigator.clipboard.writeText(`${text} ${url}`).then(() => {
            showToast('คัดลอกลิงก์แล้ว!', 'success');
        });
    }
    
    playSound('success');
    closeSocialSharing();
}

function closeSocialSharing() {
    document.getElementById('social-sharing').style.display = 'none';
}

// Enhanced Event Listeners
function setupEnhancedEventListeners() {
    // Theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => setTheme(btn.dataset.theme));
    });
    
    // Sound toggle
    const soundToggle = document.getElementById('sound-enabled');
    if (soundToggle) {
        soundToggle.addEventListener('change', toggleSound);
    }
    
    // Voice toggle
    const voiceToggle = document.getElementById('voice-enabled');
    if (voiceToggle) {
        voiceToggle.addEventListener('change', function() {
            voiceEnabled = this.checked;
            localStorage.setItem('dreamvibe_voice', voiceEnabled);
        });
    }
    
    // Notification toggle
    const notificationToggle = document.getElementById('notifications-enabled');
    if (notificationToggle) {
        notificationToggle.addEventListener('change', function() {
            if (this.checked && Notification.permission !== 'granted') {
                requestNotificationPermission();
            } else {
                notificationsEnabled = this.checked;
            }
        });
    }
    
    // Voice recording button
    const voiceBtn = document.getElementById('voice-btn');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', toggleVoiceRecording);
    }
    
    // Voice input button in textarea
    const voiceInputBtn = document.getElementById('voice-input-btn');
    if (voiceInputBtn) {
        voiceInputBtn.addEventListener('click', toggleVoiceInput);
    }
    
    // Social sharing buttons
    document.querySelectorAll('.share-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.dataset.platform;
            shareToSocial(platform, currentDreamResult);
        });
    });
    
    // Close modals on outside click
    document.addEventListener('click', function(event) {
        if (event.target === document.getElementById('voice-input')) {
            closeVoiceInput();
        }
        if (event.target === document.getElementById('social-sharing')) {
            closeSocialSharing();
        }
        if (event.target === document.getElementById('settings-panel')) {
            closeSettings();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey || event.metaKey) {
            switch(event.key) {
                case 'd':
                    event.preventDefault();
                    setTheme(currentTheme === 'light' ? 'dark' : 'light');
                    break;
                case 'k':
                    event.preventDefault();
                    toggleSettings();
                    break;
                case 'm':
                    event.preventDefault();
                    if (voiceEnabled) toggleVoiceInput();
                    break;
            }
        }
        
        if (event.key === 'Escape') {
            closeVoiceInput();
            closeSocialSharing();
            closeSettings();
        }
    });
}

// Particle Effects
function createParticles(container, count = 20) {
    const particles = document.createElement('div');
    particles.className = 'particles';
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        particles.appendChild(particle);
    }
    
    container.appendChild(particles);
    
    setTimeout(() => {
        if (container.contains(particles)) {
            container.removeChild(particles);
        }
    }, 5000);
}

// Enhanced Dream Analysis with Effects
function enhancedAnalyzeDream(dreamText) {
    const analyzeBtn = document.getElementById('analyze-btn');
    const originalText = analyzeBtn.innerHTML;
    
    // Show loading with particles
    analyzeBtn.innerHTML = '<div class="loading"></div> กำลังวิเคราะห์...';
    analyzeBtn.disabled = true;
    
    // Create loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loadingOverlay);
    
    // Add particles to hero section
    createParticles(document.querySelector('.hero'));
    
    playSound('click');
    
    // Simulate AI processing with realistic delay
    setTimeout(() => {
        const result = interpretDream(dreamText);
        currentDreamResult = result;
        
        // Remove loading overlay
        document.body.removeChild(loadingOverlay);
        
        // Show result with animation
        showEnhancedResult(result);
        
        // Reset button
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
        
        // Send notification if enabled
        if (notificationsEnabled) {
            sendNotification('ทำนายฝันเสร็จแล้ว!', result.title, '🔮');
        }
        
        playSound('success');
        
    }, 3000 + Math.random() * 2000);
}

// Enhanced Result Display
function showEnhancedResult(result) {
    const modal = document.getElementById('result-modal');
    const content = document.getElementById('result-content');
    
    const accuracy = 85 + Math.floor(Math.random() * 10);
    
    // Save to history if logged in
    if (isLoggedIn) {
        saveDreamToHistory({
            ...result,
            accuracy: accuracy
        });
    }
    
    content.innerHTML = `
        <div class="result-header animate-bounce">
            <div class="success-checkmark"></div>
            <h2>${result.title}</h2>
            <div class="accuracy">ความแม่นยำ: ${accuracy}%</div>
        </div>
        
        <div class="result-body animate-slide-up">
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
                <button class="share-btn" onclick="showEnhancedSharing(currentDreamResult)">
                    <i class="fas fa-share"></i> แชร์ผลทำนาย
                </button>
                ${isLoggedIn ? '<button class="save-btn" onclick="showToast(\'บันทึกแล้ว!\', \'success\')"><i class="fas fa-bookmark"></i> บันทึกแล้ว</button>' : '<button class="save-btn" onclick="showToast(\'เข้าสู่ระบบเพื่อบันทึกฝัน\', \'warning\')"><i class="fas fa-bookmark"></i> บันทึกฝัน</button>'}
            </div>
        </div>
        
        <div class="related-dreams animate-slide-right">
            <h3>🔥 คนอื่นที่ฝันคล้ายกัน:</h3>
            <div class="related-stats">
                <span>📊 ${Math.floor(Math.random() * 500) + 100} คนฝันแบบนี้ในสัปดาห์นี้</span>
                <span>⭐ เรทติ้งความแม่นยำ: 4.${Math.floor(Math.random() * 3) + 7}/5</span>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Add particles to modal
    createParticles(content, 15);
    
    // Update challenge progress
    if (isLoggedIn) {
        updateChallengeProgress('dream_analysis');
    }
}

// Store current dream result for sharing
let currentDreamResult = null;

// Update the main initialization to include enhanced features
function initializeApp() {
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
    
    // Initialize enhanced features
    initializeEnhancedFeatures();
}

// Override the original analyzeDream function
function analyzeDream(dreamText) {
    enhancedAnalyzeDream(dreamText);
}

// Add auto-theme detection
function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

// Listen for system theme changes
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (currentTheme === 'auto') {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// Daily motivation notifications
function scheduleDailyNotifications() {
    if (!notificationsEnabled) return;
    
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0); // 9 AM tomorrow
    
    const timeUntilTomorrow = tomorrow.getTime() - now.getTime();
    
    setTimeout(() => {
        sendNotification(
            'เช้าดี! มีฝันอะไรเมื่อคืนไหม? 🌅',
            'มาทำนายฝันกับ DreamVibe กันเถอะ',
            '🌙'
        );
        
        // Schedule next day
        scheduleDailyNotifications();
    }, timeUntilTomorrow);
}

// Initialize daily notifications
setTimeout(scheduleDailyNotifications, 5000);