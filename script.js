
(function () {
    // ===== GLOBAL PRELOADER - Saare assets load karega =====
    const globalPreloader = document.getElementById('globalPreloader');
    const landingPage = document.getElementById('landingPage');
    const enterBtn = document.getElementById('enterBtn');
    const body = document.body;

    // Loading elements
    const globalLoadingBar = document.getElementById('globalLoadingBar');
    const globalLoadingPercentage = document.getElementById('globalLoadingPercentage');
    const loadingStats = document.getElementById('loadingStats');
    const loadingDetails = document.getElementById('loadingDetails');

    // ===== ASSETS LIST - Sab kuch yahan add karo =====
    const websiteAssets = {
        images: [
            'first.png',
            'loading2.gif',
            'robot.gif',
            'first1.png',
            'k.png',
            'loading.gif',
            'robot.png',
            'robot2.png',
            'robot3.png',
            'robot3.jpeg',
            'home-mobile.png',
            'home-mobile.gif',
            'home.gif',
            'home.png',

        ],
        css: [
            'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap',
        ],
        js: [],
        fonts: [
            'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap',
        ],
    };

    // Saare assets ko ek array mein convert karo
    let allAssets = [];
    for (let category in websiteAssets) {
        allAssets = allAssets.concat(websiteAssets[category]);
    }
    allAssets = [...new Set(allAssets)];

    let loadedCount = 0;
    let totalAssets = allAssets.length;
    let failedAssets = [];

    // Agar koi assets nahi to bhi preloader hat jaye
    if (totalAssets === 0) {
        totalAssets = 1;
    }

    // Update progress function - FIXED: 100% se upar nahi jayega
    function updateGlobalProgress() {
        // Ensure loadedCount totalAssets se zyada na ho
        if (loadedCount > totalAssets) {
            loadedCount = totalAssets;
        }

        let percentage = Math.min(100, Math.round((loadedCount / totalAssets) * 100));

        // Percentage update
        if (globalLoadingPercentage) {
            globalLoadingPercentage.textContent = percentage + '%';
        }

        // Loading bar update
        if (globalLoadingBar) {
            globalLoadingBar.style.width = percentage + '%';
        }

        // Stats update
        if (loadingStats) {
            if (percentage < 30) {
                loadingStats.textContent = 'INITIALIZING SYSTEM';
            } else if (percentage < 60) {
                loadingStats.textContent = 'LOADING ASSETS';
            } else if (percentage < 90) {
                loadingStats.textContent = 'ALMOST READY';
            } else {
                loadingStats.textContent = 'SYSTEM READY';
            }
        }

        // Details update
        if (loadingDetails) {
            loadingDetails.textContent = `Loaded ${loadedCount} of ${totalAssets} assets`;
        }

        // Jab saare assets load ho jayein
        if (loadedCount >= totalAssets) {
            setTimeout(() => {
                globalPreloader.classList.add('fade-out');
                setTimeout(() => {
                    landingPage.classList.add('show');
                    console.log('All assets loaded:', totalAssets, 'assets');
                }, 1000);
            }, 800);
        }
    }

    // Asset load karne ka function
    function loadAsset(asset) {
        return new Promise((resolve) => {
            if (asset.match(/\.(jpg|jpeg|png|gif|webp|svg|ico)$/i)) {
                const img = new Image();
                img.src = asset;
                img.onload = () => {
                    console.log('✅ Loaded:', asset);
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                };
                img.onerror = () => {
                    console.log('❌ Failed:', asset);
                    failedAssets.push(asset);
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                };
            }
            else if (asset.match(/\.css$/i)) {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = asset;
                link.onload = () => {
                    console.log('✅ Loaded CSS:', asset);
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                };
                link.onerror = () => {
                    console.log('❌ Failed CSS:', asset);
                    failedAssets.push(asset);
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                };
                document.head.appendChild(link);
            }
            else if (asset.match(/\.js$/i)) {
                const script = document.createElement('script');
                script.src = asset;
                script.onload = () => {
                    console.log('✅ Loaded JS:', asset);
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                };
                script.onerror = () => {
                    console.log('❌ Failed JS:', asset);
                    failedAssets.push(asset);
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                };
                document.body.appendChild(script);
            }
            else if (asset.includes('fonts.googleapis.com')) {
                if (document.fonts) {
                    document.fonts.ready.then(() => {
                        console.log('✅ Loaded Fonts');
                        loadedCount++;
                        updateGlobalProgress();
                        resolve();
                    }).catch(() => {
                        console.log('❌ Failed Fonts');
                        failedAssets.push(asset);
                        loadedCount++;
                        updateGlobalProgress();
                        resolve();
                    });
                } else {
                    setTimeout(() => {
                        loadedCount++;
                        updateGlobalProgress();
                        resolve();
                    }, 500);
                }
            }
            else {
                setTimeout(() => {
                    loadedCount++;
                    updateGlobalProgress();
                    resolve();
                }, 500);
            }
        });
    }

    // Saare assets load karo
    async function loadAllAssets() {
        console.log('Starting to load', totalAssets, 'assets...');

        // Sab ek saath load karo
        await Promise.all(allAssets.map(asset => loadAsset(asset)));

        // Ensure final update
        if (loadedCount < totalAssets) {
            loadedCount = totalAssets;
            updateGlobalProgress();
        }
    }

    // Start loading
    loadAllAssets();

    // Safety timeout
    setTimeout(() => {
        if (!globalPreloader.classList.contains('fade-out')) {
            console.log('Safety timeout');
            globalPreloader.classList.add('fade-out');
            setTimeout(() => {
                landingPage.classList.add('show');
            }, 1000);
        }
    }, 10000);

    // ENTER BUTTON CLICK
    if (enterBtn) {
        enterBtn.addEventListener('click', function (e) {
            body.classList.add('show-black');

            setTimeout(() => {
                body.classList.remove('show-black');
                body.classList.add('show-loader');
            }, 1500);

            setTimeout(() => {
                window.location.href = "home.html";
            },);
        });
    }
})();