(function () {
    // particles
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    function initParticles() {
        width = window.innerWidth; height = window.innerHeight;
        canvas.width = width; canvas.height = height;
        particles = [];
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * width, y: Math.random() * height,
                size: Math.random() * 6 + 2,
                speedX: (Math.random() - 0.5) * 0.8,
                speedY: (Math.random() - 0.5) * 0.6,
                char: Math.random() > 0.7 ? (Math.random() > 0.5 ? '1' : '0') : null,
                alpha: Math.random() * 0.7 + 0.3,
                color: `hsl(${180 + Math.random() * 60}, 100%, 65%)`
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);
        for (let p of particles) {
            p.x += p.speedX; p.y += p.speedY;
            if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;
            ctx.shadowBlur = 20; ctx.shadowColor = '#0af'; ctx.globalAlpha = p.alpha;
            if (p.char) {
                ctx.font = `${p.size * 8}px 'Courier New', monospace`;
                ctx.fillStyle = p.color; ctx.fillText(p.char, p.x, p.y);
            } else {
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color; ctx.fill();
            }
        }
        ctx.shadowBlur = 0;
        requestAnimationFrame(drawParticles);
    }
    window.addEventListener('resize', initParticles);
    initParticles(); drawParticles();

    // digital updates
    setInterval(() => {
        document.querySelectorAll('.digital-num').forEach(el => {
            if (el.id === 'radarNum') el.innerText = Math.floor(70 + Math.random() * 28) + '%';
            else if (el.id === 'driveNum') el.innerText = Math.random() > 0.5 ? '0110' : '1001';
            else if (el.id === 'aiNum') el.innerText = '0x' + Math.floor(Math.random() * 256).toString(16).toUpperCase();
        });
    }, 1000);

    // mouse move effect
    document.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        document.querySelectorAll('.gadget').forEach((gadget, index) => {
            const factor = (index % 2 === 0) ? 8 : -8;
            gadget.style.transform = `translate(${mouseX * factor}px, ${mouseY * factor}px)`;
        });
        const core = document.querySelector('.central-png');
        if (core) core.style.transform = `translate(${mouseX * 10}px, ${mouseY * 10}px) scale(1.02)`;
    });

    // popup logic
    const overlay = document.getElementById('detailOverlay');
    const detailTitle = document.getElementById('detailTitle');
    const detailSvg = document.getElementById('detailSvg');
    const detailSpecs = document.getElementById('detailSpecs');
    const closeBtn = document.getElementById('closeDetail');

    // ========== UTILITY FUNCTIONS ==========
    function simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = ((hash << 5) - hash) + str.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash).toString(16).substring(0, 8);
    }

    function checkURLSafety(url) {
        // Check HTTP vs HTTPS
        const hasHttps = url.toLowerCase().startsWith('https://');
        const hasHttp = url.toLowerCase().startsWith('http://');

        // Suspicious keywords
        const suspiciousKeywords = ['login', 'verify', 'secure', 'account', 'update', 'bank', 'paypal', 'signin'];
        const urlLower = url.toLowerCase();
        let suspiciousCount = 0;
        suspiciousKeywords.forEach(keyword => {
            if (urlLower.includes(keyword)) suspiciousCount++;
        });

        // Domain analysis (basic)
        let riskLevel = 'low';
        let reasons = [];

        if (!hasHttps && hasHttp) {
            reasons.push('❌ HTTP connection (not secure)');
            riskLevel = 'high';
        }
        if (suspiciousCount >= 2) {
            reasons.push(`⚠️ Contains ${suspiciousCount} suspicious keywords`);
            if (riskLevel !== 'high') riskLevel = 'medium';
        }
        if (urlLower.includes(' ')) {
            reasons.push('⚠️ URL contains spaces');
        }
        if (urlLower.includes('@')) {
            reasons.push('❌ URL contains @ symbol (possible redirect)');
            riskLevel = 'high';
        }

        if (reasons.length === 0) {
            reasons.push('✅ URL appears safe (basic check)');
        }

        return { riskLevel, reasons };
    }

    async function checkVirusTotal(fileHash) {
        // Simulate VirusTotal API call
        return new Promise(resolve => {
            setTimeout(() => {
                // Simulate response based on hash
                const random = Math.random();
                if (random < 0.3) {
                    resolve({ detected: true, positives: 5, total: 70 });
                } else if (random < 0.6) {
                    resolve({ detected: false, positives: 0, total: 70 });
                } else {
                    resolve({ detected: null, positives: 1, total: 70 });
                }
            }, 1500);
        });
    }

    // ========== GADGET UI GENERATORS ==========
    function getMalwareUI() {
        return `<div class="spec-item">
                    <div class="spec-label">🛡️ MALWARE SCANNER</div>
                    <div class="spec-value">
                        <input type="file" id="malwareFileInput">
                        <button id="scanFileBtn">🔍 SCAN FILE</button>
                        <div id="malwareResults" class="results-box">✅ Ready to scan</div>
                        
                        <hr style="border-color:#0ff5; margin:20px 0">
                        
                        <input type="text" id="hashInput" placeholder="Enter file hash (MD5/SHA1)">
                        <button id="checkHashBtn">🔎 CHECK HASH (VT SIM)</button>
                        <div id="hashResults" class="results-box">🔍 Enter hash to check</div>
                        
                        <hr style="border-color:#0ff5; margin:20px 0">
                        
                        <div class="spec-label">📊 FILE STATS</div>
                        <div>Common malware extensions: .exe, .scr, .vbs, .bat</div>
                    </div>
                </div>`;
    }

    function getScamUI() {
        return `<div class="spec-item">
                    <div class="spec-label">🎣 SCAM GATE - PHISHING DETECTOR</div>
                    <div class="spec-value">
                        <input type="url" id="urlInput" placeholder="Enter URL (e.g., http://example.com)">
                        <button id="checkUrlBtn">🔍 CHECK URL</button>
                        <div id="urlResults" class="results-box">🌐 Enter URL to analyze</div>
                        
                        <div style="margin-top:20px">
                            <div class="spec-label">📋 RECENT SCAMS</div>
                            <ul style="list-style-type: none; padding:0">
                                <li>⚠️ fake-bank-login.xyz - PHISHING</li>
                                <li>✅ google.com - SAFE</li>
                                <li>⚠️ secure-verify-paypal.com - SUSPICIOUS</li>
                            </ul>
                        </div>
                    </div>
                </div>`;
    }

    function getPermissionUI() {
        return `<div class="spec-item">
                    <div class="spec-label">🔐 PERMISSION INSPECTOR</div>
                    <div class="spec-value">
                        <button id="checkPermissionsBtn">🔍 AUDIT PERMISSIONS</button>
                        <div id="permissionResults" class="results-box">
                            📡 Checking permissions...
                        </div>
                        
                        <div style="margin-top:15px">
                            <div class="spec-label">⚠️ PRIVACY TIPS</div>
                            <ul>
                                <li>Camera should be blocked by default</li>
                                <li>Microphone access only when needed</li>
                                <li>Location access can reveal identity</li>
                            </ul>
                        </div>
                    </div>
                </div>`;
    }

    function getWifiUI() {
        return `<div class="spec-item">
                    <div class="spec-label">📶 FAKE WIFI DETECTOR</div>
                    <div class="spec-value">
                        <input type="text" id="wifiNameInput" placeholder="Enter WiFi network name (SSID)">
                        <button id="analyzeWifiBtn">🔍 ANALYZE RISK</button>
                        <div id="wifiResults" class="results-box">📡 Enter network name to analyze</div>
                        
                        <div style="margin-top:20px">
                            <div class="spec-label">⚡ RISK CHECKLIST</div>
                            <ul class="checklist">
                                <li><input type="checkbox" id="openNetwork"> Open network (no password)</li>
                                <li><input type="checkbox" id="publicPlace"> Public place (airport/cafe)</li>
                                <li><input type="checkbox" id="similarName"> Similar to legit network (e.g., "Starbucks_WiFi_Free")</li>
                                <li><input type="checkbox" id="noEncryption"> No WPA2/WPA3 encryption</li>
                            </ul>
                            <button id="calculateRiskBtn">📊 CALCULATE RISK</button>
                        </div>
                    </div>
                </div>`;
    }

    function getAdvisorUI() {
        return `<div class="spec-item">
                    <div class="spec-label">🧠 MONBRAIN AI ADVISOR</div>
                    <div class="spec-value">
                        <div class="chat-messages" id="chatMessages">
                            <div class="chat-message bot">Hello! I'm your cybersecurity advisor. Ask me anything about online safety!</div>
                        </div>
                        
                        <select id="questionSelect">
                            <option value="phishing">How to detect phishing emails?</option>
                            <option value="password">What makes a strong password?</option>
                            <option value="publicwifi">Is public WiFi safe?</option>
                            <option value="malware">How to avoid malware?</option>
                            <option value="2fa">Why use 2-factor authentication?</option>
                            <option value="custom">Custom question...</option>
                        </select>
                        
                        <textarea id="customQuestion" placeholder="Type your question here..." style="display:none; margin-top:10px;"></textarea>
                        
                        <button id="askQuestionBtn">🔮 ASK MONBRAIN</button>
                        
                        <div style="margin-top:20px">
                            <div class="spec-label">💡 DAILY SECURITY TIP</div>
                            <div id="dailyTip" class="results-box"></div>
                        </div>
                    </div>
                </div>`;
    }

    // ========== EVENT ATTACHERS ==========
    function attachMalwareEvents() {
        // File scan
        document.getElementById('scanFileBtn')?.addEventListener('click', async () => {
            const fileInput = document.getElementById('malwareFileInput');
            const file = fileInput.files[0];
            const resultsDiv = document.getElementById('malwareResults');

            if (!file) {
                resultsDiv.innerHTML = '<span class="risk-high">⚠️ Please select a file first</span>';
                return;
            }

            resultsDiv.innerHTML = '🔍 Scanning file...';

            // Simulate scanning
            setTimeout(() => {
                const extension = file.name.split('.').pop().toLowerCase();
                const size = file.size;

                let risk = 'low';
                let message = '';

                // Check extension
                const dangerousExt = ['exe', 'scr', 'vbs', 'bat', 'cmd', 'ps1', 'jar'];
                const suspiciousExt = ['js', 'vba', 'docm', 'xlsm'];

                if (dangerousExt.includes(extension)) {
                    risk = 'high';
                    message = `⚠️ Dangerous executable type (.${extension}) - High risk`;
                } else if (suspiciousExt.includes(extension)) {
                    risk = 'medium';
                    message = `⚠️ Suspicious file type (.${extension}) - Medium risk`;
                } else {
                    message = `✅ File type (.${extension}) appears safe`;
                }

                // Check size (very small files could be suspicious)
                if (size < 1024 && (extension === 'exe' || extension === 'scr')) {
                    risk = 'high';
                    message += ' | Very small executable - potential malware';
                }

                const riskClass = risk === 'high' ? 'risk-high' : (risk === 'medium' ? 'risk-mid' : 'risk-low');
                resultsDiv.innerHTML = `<span class="${riskClass}">${message} (${(size / 1024).toFixed(2)} KB)</span>`;
            }, 1500);
        });

        // Hash check (simulated VirusTotal)
        document.getElementById('checkHashBtn')?.addEventListener('click', async () => {
            const hashInput = document.getElementById('hashInput');
            const hash = hashInput.value.trim();
            const resultsDiv = document.getElementById('hashResults');

            if (!hash) {
                resultsDiv.innerHTML = '<span class="risk-mid">⚠️ Please enter a hash</span>';
                return;
            }

            resultsDiv.innerHTML = '🔍 Checking with VirusTotal (simulated)...';

            // Simulate API call
            const result = await checkVirusTotal(hash);

            if (result.detected === true) {
                resultsDiv.innerHTML = `<span class="risk-high">⚠️ MALICIOUS - Detected by ${result.positives}/${result.total} scanners</span>`;
            } else if (result.detected === false) {
                resultsDiv.innerHTML = `<span class="risk-low">✅ CLEAN - No detections (${result.positives}/${result.total})</span>`;
            } else {
                resultsDiv.innerHTML = `<span class="risk-mid">⚠️ UNKNOWN - 1/${result.total} detection (possibly suspicious)</span>`;
            }
        });
    }

    function attachScamEvents() {
        document.getElementById('checkUrlBtn')?.addEventListener('click', () => {
            const urlInput = document.getElementById('urlInput');
            const url = urlInput.value.trim();
            const resultsDiv = document.getElementById('urlResults');

            if (!url) {
                resultsDiv.innerHTML = '<span class="risk-mid">⚠️ Please enter a URL</span>';
                return;
            }

            const { riskLevel, reasons } = checkURLSafety(url);

            let html = '';
            if (riskLevel === 'high') {
                html = '<span class="risk-high">⚠️ HIGH RISK - PHISHING LIKELY</span><ul>';
            } else if (riskLevel === 'medium') {
                html = '<span class="risk-mid">⚠️ MEDIUM RISK - SUSPICIOUS</span><ul>';
            } else {
                html = '<span class="risk-low">✅ LOW RISK - APPEARS SAFE</span><ul>';
            }

            reasons.forEach(reason => {
                html += `<li>${reason}</li>`;
            });
            html += '</ul>';

            resultsDiv.innerHTML = html;
        });
    }

    function attachPermissionEvents() {
        document.getElementById('checkPermissionsBtn')?.addEventListener('click', async () => {
            const resultsDiv = document.getElementById('permissionResults');
            resultsDiv.innerHTML = '🔍 Auditing permissions...';

            let permissionsHtml = '';

            // Check various permissions
            const permissions = [
                { name: 'camera', label: 'Camera' },
                { name: 'microphone', label: 'Microphone' },
                { name: 'geolocation', label: 'Location' },
                { name: 'notifications', label: 'Notifications' },
                { name: 'clipboard-read', label: 'Clipboard Read' },
                { name: 'clipboard-write', label: 'Clipboard Write' }
            ];

            for (const perm of permissions) {
                try {
                    if (navigator.permissions && navigator.permissions.query) {
                        const result = await navigator.permissions.query({ name: perm.name });
                        let status = result.state;
                        let color = status === 'granted' ? 'risk-high' : (status === 'prompt' ? 'risk-mid' : 'risk-low');
                        permissionsHtml += `<div><span class="${color}">${perm.label}: ${status.toUpperCase()}</span></div>`;
                    } else {
                        permissionsHtml += `<div>${perm.label}: ⚠️ Permissions API not supported</div>`;
                    }
                } catch (e) {
                    permissionsHtml += `<div>${perm.label}: ❓ Not available</div>`;
                }
            }

            // Also check for cookies/localStorage
            permissionsHtml += '<hr style="border-color:#0ff3">';
            permissionsHtml += '<div>🍪 Cookies enabled: ' + (navigator.cookieEnabled ? '<span class="risk-mid">YES</span>' : '<span class="risk-low">NO</span>') + '</div>';

            resultsDiv.innerHTML = permissionsHtml;
        });
    }

    function attachWifiEvents() {
        document.getElementById('analyzeWifiBtn')?.addEventListener('click', () => {
            const wifiInput = document.getElementById('wifiNameInput');
            const wifiName = wifiInput.value.trim();
            const resultsDiv = document.getElementById('wifiResults');

            if (!wifiName) {
                resultsDiv.innerHTML = '<span class="risk-mid">⚠️ Enter a WiFi network name</span>';
                return;
            }

            // Analyze WiFi name
            let riskScore = 0;
            let reasons = [];

            // Check for suspicious patterns
            if (wifiName.toLowerCase().includes('free')) {
                riskScore += 30;
                reasons.push('"Free" in name - often used for rogue hotspots');
            }

            if (wifiName.toLowerCase().includes('public')) {
                riskScore += 20;
                reasons.push('Public network - high risk');
            }

            if (wifiName.toLowerCase().includes('wifi') || wifiName.toLowerCase().includes('wi-fi')) {
                riskScore += 10;
            }

            if (wifiName.match(/[0-9]{4,}/)) {
                riskScore += 15;
                reasons.push('Contains numbers - might mimic official networks');
            }

            // Check against known legit SSIDs (simulated)
            const legitSSIDs = ['starbucks', 'att', 'xfinity', 'google', 'tmobile'];
            legitSSIDs.forEach(legit => {
                if (wifiName.toLowerCase().includes(legit)) {
                    riskScore += 25;
                    reasons.push(`Mimics legitimate network "${legit}"`);
                }
            });

            // Default risk if no patterns
            if (riskScore === 0) {
                riskScore = 10;
                reasons.push('Generic network name - unknown security');
            }

            let riskLevel = riskScore < 30 ? 'low' : (riskScore < 60 ? 'medium' : 'high');
            let riskClass = riskLevel === 'high' ? 'risk-high' : (riskLevel === 'medium' ? 'risk-mid' : 'risk-low');

            let html = `<span class="${riskClass}">⚠️ RISK SCORE: ${riskScore}% - ${riskLevel.toUpperCase()} RISK</span><ul>`;
            reasons.forEach(reason => html += `<li>${reason}</li>`);
            html += '</ul>';

            resultsDiv.innerHTML = html;
        });

        document.getElementById('calculateRiskBtn')?.addEventListener('click', () => {
            const openNetwork = document.getElementById('openNetwork')?.checked || false;
            const publicPlace = document.getElementById('publicPlace')?.checked || false;
            const similarName = document.getElementById('similarName')?.checked || false;
            const noEncryption = document.getElementById('noEncryption')?.checked || false;

            let riskScore = 0;
            if (openNetwork) riskScore += 30;
            if (publicPlace) riskScore += 25;
            if (similarName) riskScore += 35;
            if (noEncryption) riskScore += 40;

            // Base risk
            if (riskScore === 0) riskScore = 10;

            let riskLevel = riskScore < 30 ? 'low' : (riskScore < 60 ? 'medium' : 'high');
            let riskClass = riskLevel === 'high' ? 'risk-high' : (riskLevel === 'medium' ? 'risk-mid' : 'risk-low');

            const resultsDiv = document.getElementById('wifiResults');
            resultsDiv.innerHTML = `<span class="${riskClass}">📊 OVERALL RISK: ${riskScore}% - ${riskLevel.toUpperCase()}</span>
                    <br>Based on ${openNetwork + publicPlace + similarName + noEncryption} risk factors`;
        });
    }

    function attachAdvisorEvents() {
        // Daily tips
        const tips = [
            'Use a password manager for unique passwords',
            'Enable 2-factor authentication everywhere',
            'Never click links in suspicious emails',
            'Keep software updated to patch vulnerabilities',
            'Use VPN on public WiFi networks',
            'Backup important data regularly',
            'Be careful what you share on social media'
        ];
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        document.getElementById('dailyTip').innerHTML = `💡 ${randomTip}`;

        // Question selector
        const questionSelect = document.getElementById('questionSelect');
        const customQuestion = document.getElementById('customQuestion');

        questionSelect.addEventListener('change', () => {
            if (questionSelect.value === 'custom') {
                customQuestion.style.display = 'block';
            } else {
                customQuestion.style.display = 'none';
            }
        });

        document.getElementById('askQuestionBtn').addEventListener('click', () => {
            const chatMessages = document.getElementById('chatMessages');
            let question = '';

            if (questionSelect.value === 'custom') {
                question = customQuestion.value.trim();
                if (!question) {
                    question = 'Tell me a security tip';
                }
            } else {
                // Predefined questions
                const questions = {
                    phishing: 'How can I detect phishing emails?',
                    password: 'What makes a strong password?',
                    publicwifi: 'Is it safe to use public WiFi?',
                    malware: 'How can I avoid malware infections?',
                    '2fa': 'Why should I use two-factor authentication?'
                };
                question = questions[questionSelect.value];
            }

            // Add user message
            chatMessages.innerHTML += `<div class="chat-message user">${question}</div>`;

            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulate AI response
            setTimeout(() => {
                let response = '';

                if (question.toLowerCase().includes('phishing')) {
                    response = '🔍 Look for: Urgent language, spoofed sender addresses, mismatched URLs, poor grammar. Never click links directly - type them manually.';
                } else if (question.toLowerCase().includes('password')) {
                    response = '🔐 Use 12+ characters with mix of upper/lowercase, numbers, symbols. Better: Use a passphrase like "correct-horse-battery-staple" or a password manager.';
                } else if (question.toLowerCase().includes('wifi')) {
                    response = '📶 Public WiFi is risky! Use a VPN, avoid sensitive transactions, and verify the network name with staff. Turn off file sharing.';
                } else if (question.toLowerCase().includes('malware')) {
                    response = '🛡️ Avoid: Unknown downloads, email attachments from strangers, pirated software. Keep OS updated, use antivirus, and beware of fake alerts.';
                } else if (question.toLowerCase().includes('2fa') || question.toLowerCase().includes('two-factor')) {
                    response = '🔑 2FA adds a second layer of security. Even if password is stolen, attacker needs your phone or biometric. Use authenticator apps, not SMS if possible.';
                } else {
                    response = '🤖 That\'s a good question! Always prioritize: Keep software updated, use unique passwords, be skeptical of unsolicited requests, and enable 2FA.';
                }

                chatMessages.innerHTML += `<div class="chat-message bot">${response}</div>`;
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        });
    }

    // ========== SHOW GADGET DETAIL ==========
    function showGadgetDetail(id) {
        let title = '';
        let svg = '';
        let ui = '';
        let fn = null;

        switch (id) {
            case 'malware':
                title = 'MALWARE VISION';
                svg = '<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>';
                ui = getMalwareUI();
                fn = attachMalwareEvents;
                break;
            case 'scam':
                title = 'SCAM GATE';
                svg = '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="9" r="1.8" fill="cyan"/><path d="M8 15 L16 15"/>';
                ui = getScamUI();
                fn = attachScamEvents;
                break;
            case 'permission':
                title = 'PERMISSION INSPECTOR';
                svg = '<path d="M6 12 H18 M12 6 V18" stroke-width="2.2"/><circle cx="12" cy="12" r="8"/>';
                ui = getPermissionUI();
                fn = attachPermissionEvents;
                break;
            case 'wifi':
                title = 'FAKE WIFI DETECTOR';
                svg = '<polygon points="12,4 20,20 4,20"/><circle cx="12" cy="14" r="2" fill="cyan"/>';
                ui = getWifiUI();
                fn = attachWifiEvents;
                break;
            case 'advisor':
                title = 'MONBRAIN AI';
                svg = '<path d="M5 12 L9 8 L15 16 L19 12" stroke-width="2.2"/><circle cx="12" cy="12" r="2.5" fill="cyan"/>';
                ui = getAdvisorUI();
                fn = attachAdvisorEvents;
                break;
            default:
                title = 'CYBERMON';
                svg = '<circle cx="12" cy="12" r="10"/>';
                ui = '<div class="spec-item">🔒 Secure module</div>';
        }

        detailTitle.innerText = title;
        detailSvg.innerHTML = svg;
        detailSpecs.innerHTML = ui;
        overlay.classList.add('active');

        if (fn) {
            setTimeout(fn, 100);
        }
    }

    // Attach click handlers to gadgets
    document.querySelectorAll('.gadget[data-gadget]').forEach(g => {
        g.addEventListener('click', (e) => {
            e.stopPropagation();
            showGadgetDetail(g.dataset.gadget);
        });
    });

    // Close handlers
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
    });

    // Initialize daily tip for advisor (will be replaced when opened)
    // But we'll set it anyway for demo
    if (document.getElementById('dailyTip')) {
        const tips = [
            'Use a password manager for unique passwords',
            'Enable 2-factor authentication everywhere',
            'Never click links in suspicious emails',
            'Keep software updated to patch vulnerabilities',
            'Use VPN on public WiFi networks'
        ];
        document.getElementById('dailyTip').innerHTML = `💡 ${tips[Math.floor(Math.random() * tips.length)]}`;
    }
})();