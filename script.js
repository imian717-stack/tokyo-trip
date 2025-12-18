// 核心函數：設置行程內容的顯示狀態 (只顯示目標 Day)
// 根據目標 Day 數 (targetDayNumber)，只顯示該 Day 的內容。
function setActiveDayContent(targetDayNumber, targetButton) {
    // 隱藏所有 Day 的行程內容
    document.querySelectorAll('[id^="itinerary-day"]').forEach(day => {
        day.style.display = 'none';
    });

    // 確定目標 Day 的 ID (e.g., "itinerary-day2")
    const targetId = `itinerary-day${targetDayNumber}`;
    const targetContent = document.getElementById(targetId);

    // 顯示目標 Day 的內容 (只顯示這一個)
    if (targetContent) {
        targetContent.style.display = 'block';
    }

    // 處理底部導航按鈕的 active 狀態
    document.querySelectorAll('.bottom-nav .nav-button').forEach(btn => {
        btn.classList.remove('active');
    });
    if (targetButton) {
        targetButton.classList.add('active');
    }
}


// 核心函數：處理頂部 Tabs (行程/總覽/天氣) 的切換
function handleTabsSwitching() {
    const tabs = document.querySelectorAll('.tabs-nav .tab-button');
    const contentSections = document.querySelectorAll('.main-content');
    const itinerarySections = document.querySelectorAll('[id^="itinerary-day"]');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab'); 
            
            // 1. 處理按鈕的 active 狀態
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // 2. 隱藏「所有」內容區塊（包括行程、總覽、天氣）
            contentSections.forEach(section => {
                section.style.display = 'none';
            });
            itinerarySections.forEach(day => {
                day.style.display = 'none';
            });

            // 3. 顯示目標區塊
            if (targetId === 'itinerary') {
                // 點擊「行程」：預設顯示 Day 1
                setActiveDayContent(1, document.querySelector('.bottom-nav .nav-button[data-day="1"]'));
            } else {
                // 點擊「總覽」或「天氣」：顯示對應 ID 的區塊
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.style.display = 'block';
                }

                // 點擊非行程 Tab 時，移除底部 Day 按鈕的 active 狀態
                document.querySelectorAll('.bottom-nav .nav-button').forEach(btn => {
                    btn.classList.remove('active');
                });
            }
        });
    });
}

// 主函數：處理底部 Day 導航按鈕的點擊事件
function handleDaySwitching() {
    const bottomNavButtons = document.querySelectorAll('.bottom-nav .nav-button');

    bottomNavButtons.forEach(button => {
        button.addEventListener('click', () => {
            const dayValue = button.getAttribute('data-day');

            // --- A. 先隱藏所有可能的頁面區塊 ---
            // 隱藏總覽、天氣、地圖
            document.getElementById('overview').style.display = 'none';
            document.getElementById('weather').style.display = 'none';
            document.getElementById('map').style.display = 'none';
            // 隱藏所有行程天數 (Day 1~4)
            document.querySelectorAll('main[id^="itinerary-day"]').forEach(el => el.style.display = 'none');

            // --- B. 根據點擊的按鈕顯示對應內容 ---

            // 1. 處理 Day 1, 2, 3, 4 按鈕
            if (dayValue >= 1 && dayValue <= 4) {
                const targetDayNumber = parseInt(dayValue);

                // 確保頂部 Tab 樣式回到「行程」
                document.querySelectorAll('.tab-button').forEach(t => t.classList.remove('active'));
                document.querySelector('.tab-button[data-tab="itinerary"]').classList.add('active');

                // 切換到目標 Day 的內容
                setActiveDayContent(targetDayNumber, button);
            } 
            
            // 2. 處理地圖按鈕 (現在實現它！)
            else if (dayValue === 'map') {
                // 顯示地圖區塊
                document.getElementById('map').style.display = 'block';

                // 移除所有底部按鈕的 active 樣式，並給地圖按鈕加上 active
                bottomNavButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // (選做) 如果你想讓地圖出現時，頂部 Tab 不要亮在任何一個上面
                document.querySelectorAll('.tab-button').forEach(t => t.classList.remove('active'));
            }
        });
    });
}

// 核心函數：處理 Modal 彈窗
function handleModal() {
    // 獲取彈窗相關的 DOM 元素
    const modal = document.getElementById('info-modal');
    const closeButton = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    // 獲取所有觸發彈窗的按鈕 (包含 'modal-trigger' class 的 h3 和 'nav-button' class 的 a)
    // 我們使用 [data-content] 屬性來判斷要顯示哪種內容
    const modalTriggers = [
        ...document.querySelectorAll('.spot-card h3.modal-trigger'),
        ...document.querySelectorAll('.spot-card a.nav-button')
    ];

    // --- 1. 定義彈窗的內容資料 (這裡是硬編碼的範例資料) ---
    // Key 必須與 HTML 中觸發元素的 data-content 屬性值一致
 const modalData = {
        'flight-gk12': {
            title: '🛫 GK12 航班詳情 (去程)',
            content: `
                <div class="modal-info-block">
                    <strong>航班號：</strong> GK12 (捷星航空)
                </div>
                <div class="modal-info-block">
                    <strong>時間：</strong> 12/19 (五) 02:30 - 06:35
                </div>
                <div class="modal-info-block">
                    <strong>路線：</strong> TPE (桃園一航) → NRT (成田三航)
                </div>
                <div class="modal-info-block">
                    <strong>提醒：</strong> 凌晨航班，請提早抵達櫃檯。
                </div>`
        }, 
		
        'flight-gk11': {
            title: '🛬 GK11 航班詳情 (回程)',
            content: `
                <div class="modal-info-block">
                    <strong>航班號：</strong> GK11 (捷星航空)
                </div>
                <div class="modal-info-block">
                    <strong>時間：</strong> 12/22 (一) 22:25 - 01:30 (+1)
                </div>
                <div class="modal-info-block">
                    <strong>路線：</strong> NRT (成田三航) → TPE (桃園一航)
                </div>
                <div class="modal-info-block">
                    <strong>提醒：</strong> 請於 20:25 前抵達捷星櫃檯辦理登機。
                </div>`
        
    },
        'hotel-address': {
            title: '🏨 東橫INN 北口2 地址',
            content: `
                <div class="modal-info-block">
                    <strong>飯店名稱：</strong> 東橫INN 池袋北口2
                </div>
                <div class="modal-info-block">
                    <strong>地址：</strong> 〒170-0014 東京都豊島區池袋 2-51-2
                </div>
                <div class="modal-info-block">
                    <strong>電話：</strong> +81-3-3983-1045
                </div>
                <div class="modal-info-block">
                    <strong>備註：</strong> 距離池袋站約 5 分鐘步行路程。
                </div>
            `
        },
        'flight-gk11': {
            title: '🛫 GK11 航班詳情 (回程)',
            content: `
                <div class="modal-info-block">
                    <strong>航班號：</strong> GK11 (捷星航空)
                </div>
                <div class="modal-info-block">
                    <strong>時間：</strong> 12/22 (一) 22:25 - 01:30 (+1天)
                </div>
                <div class="modal-info-block">
                    <strong>路線：</strong> NRT (成田三航) → TPE (桃園一航)
                </div>
                <div class="modal-info-block">
                    <strong>提醒：</strong> 務必在 19:30 前抵達機場開始辦理手續。
                </div>
            `
        }
    };
    
// --- 2. 設置事件監聽器 (開啟彈窗) ---
    modalTriggers.forEach(element => {
        // 先嘗試讀取 HTML 已經寫好的 data-content (例如 data-content="flight-gk11")
        let contentKey = element.getAttribute('data-content');

        // 如果 HTML 標籤上沒有寫 data-content，才執行自動判定邏輯
        if (!contentKey || contentKey === '') {
            if (element.textContent.includes('GK11')) {
                contentKey = 'flight-gk11';
            } else if (element.textContent.includes('GK12')) {
                contentKey = 'flight-gk12';
            } else if (element.textContent.includes('東橫INN') || element.textContent.includes('地址')) {
                contentKey = 'hotel-address';
            } else if (element.textContent.includes('機票')) {
                // 這是最後的保底：如果只寫「機票」又沒指定 key，預設給去程
                contentKey = 'flight-gk12';
            }
            
            // 將判定後的正確 key 存回元素，確保點擊時能抓到
            element.setAttribute('data-content', contentKey);
        }

        // 綁定點擊事件
        element.addEventListener('click', (e) => {
            e.preventDefault(); // 阻止 a 標籤跳轉
            
            const key = element.getAttribute('data-content');
            const data = modalData[key];

            if (data) {
                modalTitle.textContent = data.title;
                modalBody.innerHTML = data.content;
                modal.style.display = 'block'; // 顯示彈窗
            } else {
                console.error('找不到對應的彈窗資料:', key);
            }
        });
    });

    // --- 3. 設置事件監聽器 (關閉彈窗) ---

    // 點擊 X 關閉按鈕
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // 點擊彈窗外部區域關閉
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}


// 註冊 Modal 處理函數
// 確保您在 document.addEventListener('DOMContentLoaded', ...) 內呼叫此函數

// 網頁載入完成後，執行所有初始化函數
document.addEventListener('DOMContentLoaded', () => {
    // 預設設定：網頁載入時，顯示 Day 1 的行程內容
    setActiveDayContent(1, document.querySelector('.bottom-nav .nav-button[data-day="1"]'));
    
    // 註冊 Tabs 和 Day 的切換事件監聽
    handleTabsSwitching();
    handleDaySwitching();
    
    // 💡 【新增】呼叫 Modal 處理函數，啟用彈窗功能
    handleModal(); 
});
