// ===== 数据存储 =====
const Storage = {
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch {
            return defaultValue;
        }
    },
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
        // 记录最后修改时间
        localStorage.setItem('_lastModified', new Date().toISOString());
    },
    getAll() {
        const result = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            try { result[key] = JSON.parse(localStorage.getItem(key)); } catch { result[key] = localStorage.getItem(key); }
        }
        return result;
    },
    getSize() {
        let total = 0;
        for (let i = 0; i < localStorage.length; i++) {
            total += localStorage.getItem(localStorage.key(i)).length;
        }
        return (total / 1024).toFixed(1) + ' KB';
    }
};

// ===== 初始化数据 =====
const DEFAULT_DATA = {
    lmpDate: '2026-03-13',
    prePregnancyWeight: 50,
    supplements: [
        { id: 1, name: '爱乐维', icon: '💊', frequency: '每日1次', checked: false },
        { id: 2, name: '铁剂', icon: '💊', frequency: '每日2次', checked: false },
        { id: 3, name: '液体钙', icon: '💊', frequency: '每日2次', checked: false },
        { id: 4, name: '燕窝', icon: '🥣', frequency: '隔日1次', checked: false },
        { id: 5, name: '乳果糖', icon: '💊', frequency: '按需', checked: false }
    ],
    supplementRecords: {},
    weightRecords: [],
    movementRecords: [],
    monitorRecords: [],
    appointments: [],
    reports: [],
    transactions: [],
    budget: 5000,
    customCategories: [
        { name: '产检医疗', icon: '🏥' },
        { name: '孕期滋补', icon: '💊' },
        { name: '母婴采购', icon: '🍼' },
        { name: '餐饮', icon: '🍜' },
        { name: '交通', icon: '🚗' },
        { name: '生活用品', icon: '🧴' },
        { name: '待产物资', icon: '🎒' },
        { name: '其他', icon: '📦' }
    ],
    items: {
        mom: {
            momItems: [
                { name: '产褥垫（大号）', checked: false, status: '待选购' },
                { name: '一次性无菌内裤', checked: false, status: '待选购' },
                { name: '产妇卫生巾（计量型、长款、日用）', checked: false, status: '待选购' },
                { name: '吸管杯（弯头，卧床喝水）', checked: false, status: '待选购' },
                { name: '纸巾、棉柔巾', checked: false, status: '待选购' },
                { name: '补充能量零食（巧克力、无糖能量棒）', checked: false, status: '待选购' }
            ],
            wardItems: [
                { name: '一次性马桶垫', checked: false, status: '待选购' },
                { name: '会阴冲洗器', checked: false, status: '待选购' },
                { name: '哺乳内衣、宽松家居服', checked: false, status: '待选购' },
                { name: '袜子、防滑包跟拖鞋', checked: false, status: '待选购' },
                { name: '毛巾、洗漱套装（牙刷牙膏、护肤品）', checked: false, status: '待选购' },
                { name: '冷敷贴/会阴冰袋', checked: false, status: '待选购' },
                { name: '收腹带（顺产/剖腹产区分备注）', checked: false, status: '待选购' },
                { name: '乳头膏', checked: false, status: '待选购' }
            ],
            docItems: [
                { name: '身份证、医保卡', checked: false, status: '待选购' },
                { name: '产检全套B超单、化验单', checked: false, status: '待选购' },
                { name: '准生证/生育相关资料', checked: false, status: '待选购' },
                { name: '银行卡、现金', checked: false, status: '待选购' }
            ],
            miscItems: [
                { name: '充电器、充电宝', checked: false, status: '待选购' },
                { name: '垃圾袋', checked: false, status: '待选购' },
                { name: '衣架', checked: false, status: '待选购' },
                { name: '保温杯', checked: false, status: '待选购' },
                { name: '眼罩、耳塞（病房休息）', checked: false, status: '待选购' }
            ]
        },
        baby: {
            babyEssential: [
                { name: 'NB码新生儿纸尿裤', checked: false, status: '待选购', stock: 0 },
                { name: '新生儿包单/襁褓巾', checked: false, status: '待选购' },
                { name: '纯棉连体衣（52码）', checked: false, status: '待选购' },
                { name: '婴儿胎帽、小袜子', checked: false, status: '待选购' },
                { name: '棉柔巾、云柔巾', checked: false, status: '待选购', stock: 0 },
                { name: '纱布小方巾（擦嘴、清洁）', checked: false, status: '待选购' }
            ],
            babyFeeding: [
                { name: '新生儿奶瓶（160ml）', checked: false, status: '待选购' },
                { name: '备用奶嘴', checked: false, status: '待选购' },
                { name: '奶瓶刷、奶瓶清洗剂', checked: false, status: '待选购' },
                { name: '奶瓶消毒器/消毒锅', checked: false, status: '待选购' },
                { name: '恒温热水壶', checked: false, status: '待选购' },
                { name: '储奶袋、吸奶器（母乳备选）', checked: false, status: '待选购' },
                { name: '婴儿口水巾、围兜', checked: false, status: '待选购' }
            ],
            babyCare: [
                { name: '护臀膏（预防红屁屁）', checked: false, status: '待选购' },
                { name: '婴儿润肤乳', checked: false, status: '待选购' },
                { name: '婴儿沐浴露、洗发水（二合一可选）', checked: false, status: '待选购' },
                { name: '婴儿棉签、碘伏（肚脐护理）', checked: false, status: '待选购' },
                { name: '婴儿指甲剪', checked: false, status: '待选购' },
                { name: '抚触油', checked: false, status: '待选购' }
            ],
            babyClothes: [
                { name: '多尺码新生儿衣服（52/59码分体、连体衣）', checked: false, status: '待选购' },
                { name: '隔尿垫（大号、小号）', checked: false, status: '待选购' },
                { name: '婴儿床单、小被子', checked: false, status: '待选购' },
                { name: '婴儿枕头（小月龄可备注不强制）', checked: false, status: '待选购' },
                { name: '床中床（备选）', checked: false, status: '待选购' }
            ],
            babyTravel: [
                { name: '婴儿推车', checked: false, status: '待选购' },
                { name: '安全提篮/儿童安全座椅', checked: false, status: '待选购' },
                { name: '外出收纳包', checked: false, status: '待选购' },
                { name: '防晒帽、薄包被', checked: false, status: '待选购' }
            ],
            babyMedicine: [
                { name: '益生菌（备选）', checked: false, status: '待选购' },
                { name: '生理盐水喷鼻剂', checked: false, status: '待选购' },
                { name: '湿疹软膏（医生指导下使用）', checked: false, status: '待选购' }
            ]
        }
    },
    memos: []
};

// 孕期科普数据
const PREGNANCY_TIPS = {
    1: { title: '孕早期注意事项', content: '孕早期是胎儿器官发育的关键期，注意补充叶酸，避免接触有害物质，保持心情愉快。' },
    2: { title: '营养补充', content: '继续补充叶酸，可适量增加蛋白质摄入，多吃新鲜蔬果，避免生冷食物。' },
    3: { title: '缓解孕吐', content: '少量多餐，避免空腹，可尝试姜茶、苏打饼干缓解孕吐症状。' },
    4: { title: '第一次产检', content: '孕4周左右可进行第一次产检，确认宫内妊娠，建立孕期档案。' },
    5: { title: '胎心出现', content: '孕5-6周可通过B超看到胎心搏动，这是胎儿健康的重要标志。' },
    6: { title: '避免劳累', content: '孕早期容易疲劳，保证充足睡眠，避免剧烈运动和重体力劳动。' },
    7: { title: '情绪管理', content: '激素变化可能导致情绪波动，多与家人沟通，保持积极心态。' },
    8: { title: 'NT检查', content: '孕11-13周进行NT检查，筛查胎儿染色体异常风险。' },
    9: { title: '孕中期开始', content: '孕中期是相对舒适的阶段，可以开始适度运动，如孕妇瑜伽。' },
    10: { title: '唐氏筛查', content: '孕15-20周进行唐氏筛查，评估胎儿患唐氏综合征的风险。' },
    11: { title: '胎动初感', content: '孕18-20周开始感受到胎动，初产妇可能稍晚一些。' },
    12: { title: '大排畸检查', content: '孕20-24周进行大排畸B超，全面检查胎儿发育情况。' },
    13: { title: '血糖筛查', content: '孕24-28周进行糖耐量测试，筛查妊娠糖尿病。' },
    14: { title: '胎动计数', content: '孕28周开始每天数胎动，早中晚各1小时，正常每小时3-5次。' },
    15: { title: '胎位检查', content: '孕30周左右检查胎位，如胎位不正可在医生指导下调整。' },
    16: { title: '胎心监护', content: '孕32周开始定期胎心监护，评估胎儿宫内状况。' },
    17: { title: '分娩准备', content: '孕36周后开始准备待产包，了解分娩信号和产程。' },
    18: { title: '足月妊娠', content: '孕37周胎儿足月，随时可能分娩，密切关注身体变化。' },
    19: { title: '临产信号', content: '见红、破水、规律宫缩是临产三大信号，出现需及时就医。' },
    20: { title: '迎接宝宝', content: '保持放松心态，相信自己和宝宝，期待新生命的到来！' }
};

// B超标准值参考（按孕周）
const BPD_STANDARD = { 12: 2.0, 16: 3.5, 20: 4.8, 24: 6.0, 28: 7.2, 32: 8.0, 36: 8.8, 40: 9.5 };
const AC_STANDARD = { 12: 6.5, 16: 10.5, 20: 14.5, 24: 20.0, 28: 24.0, 32: 28.0, 36: 31.0, 40: 34.0 };
const FL_STANDARD = { 12: 0.7, 16: 2.0, 20: 3.2, 24: 4.3, 28: 5.4, 32: 6.2, 36: 6.9, 40: 7.6 };

// ===== 状态管理 =====
let currentPage = 'home';
let supplementCalendarMonth = new Date();
let movementTimerInterval = null;
let movementTimerSeconds = 0;
let currentMovementCount = 0;
let weightChart = null;
let expensePieChart = null;
let expenseTrendChart = null;
let statsPeriod = 'month';

// ===== 初始化 =====
function init() {
    // 初始化数据
    Object.keys(DEFAULT_DATA).forEach(key => {
        if (Storage.get(key) === null) {
            Storage.set(key, DEFAULT_DATA[key]);
        }
    });

    // 绑定导航事件
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
        });
    });

    // 侧边栏折叠
    document.getElementById('sidebarToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });

    // 标签页切换
    setupTabs('.fetal-tab', '.fetal-tab-content');
    setupTabs('.items-tab', '.items-tab-content');
    setupTabs('.accounting-tab', '.accounting-tab-content');

    // 渲染首页
    renderHome();
    renderSupplements();
    renderWeight();
    renderFetal();
    renderCheckup();
    renderAccounting();
    renderItems();
    renderMemos();
}

function setupTabs(tabSelector, contentSelector) {
    document.querySelectorAll(tabSelector).forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            document.querySelectorAll(tabSelector).forEach(t => t.classList.remove('active'));
            document.querySelectorAll(contentSelector).forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`tab-${tabName}`).classList.add('active');
        });
    });
}

// ===== 导航 =====
function navigateTo(page) {
    currentPage = page;
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });
    document.querySelectorAll('.page').forEach(p => {
        p.classList.toggle('active', p.id === `page-${page}`);
    });

    // 重新渲染对应页面
    switch(page) {
        case 'home': renderHome(); break;
        case 'supplements': renderSupplements(); break;
        case 'weight': renderWeight(); break;
        case 'fetal': renderFetal(); break;
        case 'checkup': renderCheckup(); break;
        case 'reports': renderReports(); break;
        case 'accounting': renderAccounting(); break;
        case 'items': renderItems(); break;
        case 'memo': renderMemos(); break;
    }
}

// ===== 首页 =====
function renderHome() {
    const lmp = new Date(Storage.get('lmpDate', DEFAULT_DATA.lmpDate));
    const today = new Date();
    const diffDays = Math.floor((today - lmp) / (1000 * 60 * 60 * 24));
    const week = Math.floor(diffDays / 7);
    const day = diffDays % 7;
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);
    const daysToDue = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    const progress = Math.min(100, Math.max(0, (diffDays / 280) * 100));

    document.getElementById('weekNumber').textContent = week > 0 ? week : 1;
    document.getElementById('lmpDate').textContent = lmp.toLocaleDateString('zh-CN');
    document.getElementById('dueDate').textContent = dueDate.toLocaleDateString('zh-CN');
    document.getElementById('countdown').textContent = daysToDue > 0 ? `还有${daysToDue}天` : '已到达预产期';
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `孕期进度 ${progress.toFixed(1)}%`;

    // 今日概览
    const weightRecords = Storage.get('weightRecords', []);
    const todayWeight = weightRecords.find(r => isSameDay(new Date(r.date), today));
    document.getElementById('todayWeight').textContent = todayWeight ? todayWeight.weight : '--';

    // 今日概览 - 改为产检倒计时
    const appointments = Storage.get('appointments', []);
    const upcoming = appointments
        .filter(a => new Date(a.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
    if (upcoming) {
        const daysToCheckup = Math.floor((new Date(upcoming.date) - today) / (1000 * 60 * 60 * 24));
        document.getElementById('todayCheckup').textContent = daysToCheckup;
    } else {
        document.getElementById('todayCheckup').textContent = '--';
    }

    // 补剂打卡
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const todayStr = formatDate(today);
    const records = Storage.get('supplementRecords', {});
    const todayRecords = records[todayStr] || {};
    const checkedCount = supplements.filter(s => todayRecords[s.id]).length;
    document.getElementById('todaySupplements').textContent = `${checkedCount}/${supplements.length}`;

    // 今日补剂列表
    const homeSupplementsList = document.getElementById('homeSupplementsList');
    homeSupplementsList.innerHTML = supplements.map(s => {
        const isChecked = todayRecords[s.id];
        return `<div class="supplement-tag ${isChecked ? 'checked' : ''}" onclick="toggleSupplement(${s.id})">
            <span class="check-icon">${isChecked ? '✓' : s.icon}</span>
            <span>${s.name}</span>
        </div>`;
    }).join('');

    // 孕期科普
    const tip = PREGNANCY_TIPS[Math.min(20, Math.max(1, Math.ceil(week / 2)))] || PREGNANCY_TIPS[1];
    document.getElementById('dailyTip').innerHTML = `
        <div class="tip-week">孕${week}周${day}天 · ${tip.title}</div>
        <div>${tip.content}</div>
    `;
}

function toggleSupplement(id) {
    const today = formatDate(new Date());
    const records = Storage.get('supplementRecords', {});
    if (!records[today]) records[today] = {};
    records[today][id] = !records[today][id];
    Storage.set('supplementRecords', records);
    renderHome();
}

// ===== 补剂 =====
function renderSupplements() {
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    const supplementItems = document.getElementById('supplementItems');
    supplementItems.innerHTML = supplements.map(s => `
        <div class="supplement-item">
            <div class="supplement-item-info">
                <span class="supplement-item-icon">${s.icon}</span>
                <div>
                    <div class="supplement-item-name">${s.name}</div>
                    <div class="supplement-item-freq">${s.frequency}</div>
                </div>
            </div>
            <div class="supplement-item-actions">
                <button onclick="deleteSupplement(${s.id})">🗑️</button>
            </div>
        </div>
    `).join('');

    renderSupplementCalendar();
}

function renderSupplementCalendar() {
    const year = supplementCalendarMonth.getFullYear();
    const month = supplementCalendarMonth.getMonth();
    document.getElementById('supplementMonthLabel').textContent = `${year}年${month + 1}月`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const records = Storage.get('supplementRecords', {});
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);

    let html = '<div class="calendar-header">日</div><div class="calendar-header">一</div><div class="calendar-header">二</div><div class="calendar-header">三</div><div class="calendar-header">四</div><div class="calendar-header">五</div><div class="calendar-header">六</div>';

    for (let i = 0; i < firstDay; i++) {
        html += '<div></div>';
    }

    const today = new Date();
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayRecords = records[dateStr] || {};
        const checkedCount = supplements.filter(s => dayRecords[s.id]).length;
        const isToday = isSameDay(new Date(dateStr), today);
        const allChecked = checkedCount === supplements.length && supplements.length > 0;

        html += `<div class="calendar-day ${isToday ? 'today' : ''} ${allChecked ? 'checked' : ''}">
            ${d}
            ${checkedCount > 0 ? `<span class="check-mark">${checkedCount}</span>` : ''}
        </div>`;
    }

    document.getElementById('supplementCalendar').innerHTML = html;
}

function changeSupplementMonth(delta) {
    supplementCalendarMonth.setMonth(supplementCalendarMonth.getMonth() + delta);
    renderSupplementCalendar();
}

function showAddSupplementModal() {
    showModal('添加补剂', `
        <div class="modal-form">
            <div class="input-group">
                <label>补剂名称</label>
                <input type="text" id="newSupplementName" placeholder="例如：DHA">
            </div>
            <div class="input-group">
                <label>服用频次</label>
                <input type="text" id="newSupplementFreq" placeholder="例如：每日1次">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addSupplement()">添加</button>
            </div>
        </div>
    `);
}

function addSupplement() {
    const name = document.getElementById('newSupplementName').value.trim();
    const freq = document.getElementById('newSupplementFreq').value.trim();
    if (!name) return;

    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements);
    supplements.push({
        id: Date.now(),
        name,
        icon: '💊',
        frequency: freq || '每日1次',
        checked: false
    });
    Storage.set('supplements', supplements);
    closeModal();
    renderSupplements();
}

function deleteSupplement(id) {
    if (!confirm('确定删除这个补剂吗？')) return;
    const supplements = Storage.get('supplements', DEFAULT_DATA.supplements).filter(s => s.id !== id);
    Storage.set('supplements', supplements);
    renderSupplements();
}

// ===== 体重 =====
function renderWeight() {
    const records = Storage.get('weightRecords', []);
    const preWeight = Storage.get('prePregnancyWeight', DEFAULT_DATA.prePregnancyWeight);

    // 设置默认日期为今天
    const dateInput = document.getElementById('weightDate');
    if (dateInput && !dateInput.value) {
        dateInput.value = formatDate(new Date());
    }

    if (records.length > 0) {
        const sorted = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latest = sorted[0];
        document.getElementById('currentWeight').textContent = latest.weight;
        document.getElementById('currentWaist').textContent = latest.waist || '--';
        document.getElementById('weightGain').textContent = `+${(latest.weight - preWeight).toFixed(1)}`;
    } else {
        document.getElementById('currentWeight').textContent = '--';
        document.getElementById('currentWaist').textContent = '--';
        document.getElementById('weightGain').textContent = '--';
    }

    // 历史记录 - 支持编辑和删除
    const historyEl = document.getElementById('weightHistory');
    const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
    historyEl.innerHTML = sortedRecords.map((r, i) => {
        const origIndex = records.indexOf(r);
        return `
        <div class="history-item">
            <div>
                <div class="history-item-date">${formatDate(new Date(r.date))}</div>
                ${r.note ? `<div class="history-item-note">${r.note}</div>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
                <div class="history-item-data">
                    <span>体重 ${r.weight}kg</span>
                    ${r.waist ? `<span>腹围 ${r.waist}cm</span>` : ''}
                    <span>排便 ${r.bowel || 0}次</span>
                </div>
                <div class="history-item-actions">
                    <button onclick="editWeightRecord(${origIndex})" title="编辑">✏️</button>
                    <button onclick="deleteWeightRecord(${origIndex})" title="删除">🗑️</button>
                </div>
            </div>
        </div>
    `}).join('');

    // 趋势图
    const sorted = [...records].sort((a, b) => new Date(a.date) - new Date(b.date));
    renderWeightChart(sorted);
}

function renderWeightChart(records) {
    const ctx = document.getElementById('weightChart');
    if (!ctx) return;

    if (weightChart) {
        weightChart.destroy();
    }

    const labels = records.map(r => formatDate(new Date(r.date)));
    const weights = records.map(r => r.weight);
    const waists = records.map(r => r.waist || null);

    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [
                {
                    label: '体重',
                    data: weights,
                    borderColor: '#8fb9a8',
                    backgroundColor: 'rgba(143, 185, 168, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: '腹围',
                    data: waists,
                    borderColor: '#e8d5b7',
                    backgroundColor: 'rgba(232, 213, 183, 0.1)',
                    tension: 0.4,
                    fill: true,
                    hidden: waists.every(w => w === null)
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}

function addWeightRecord() {
    const weight = parseFloat(document.getElementById('weightInput').value);
    const waist = parseFloat(document.getElementById('waistInput').value) || null;
    const bowel = parseInt(document.getElementById('bowelInput').value) || 0;
    const note = document.getElementById('weightNote').value.trim();
    const dateVal = document.getElementById('weightDate').value || formatDate(new Date());
    const editId = document.getElementById('weightEditId').value;

    if (!weight || isNaN(weight)) {
        alert('请输入体重');
        return;
    }

    const records = Storage.get('weightRecords', []);

    if (editId !== '') {
        // 编辑模式
        const idx = parseInt(editId);
        records[idx].date = dateVal;
        records[idx].weight = weight;
        records[idx].waist = waist;
        records[idx].bowel = bowel;
        records[idx].note = note;
    } else {
        // 新增
        records.push({
            date: dateVal,
            weight,
            waist,
            bowel,
            note
        });
    }
    Storage.set('weightRecords', records);

    // 清空表单
    document.getElementById('weightInput').value = '';
    document.getElementById('waistInput').value = '';
    document.getElementById('bowelInput').value = '';
    document.getElementById('weightNote').value = '';
    document.getElementById('weightDate').value = formatDate(new Date());
    document.getElementById('weightEditId').value = '';
    document.getElementById('weightSaveBtn').textContent = '保存记录';
    document.getElementById('weightCancelBtn').style.display = 'none';

    renderWeight();
}

function editWeightRecord(index) {
    const records = Storage.get('weightRecords', []);
    const record = records[index];
    if (!record) return;

    document.getElementById('weightInput').value = record.weight;
    document.getElementById('waistInput').value = record.waist || '';
    document.getElementById('bowelInput').value = record.bowel || 0;
    document.getElementById('weightNote').value = record.note || '';
    document.getElementById('weightDate').value = typeof record.date === 'string' && record.date.length === 10 ? record.date : formatDate(new Date(record.date));
    document.getElementById('weightEditId').value = index;
    document.getElementById('weightSaveBtn').textContent = '更新记录';
    document.getElementById('weightCancelBtn').style.display = 'block';

    // 滚动到表单
    document.getElementById('weightInput').scrollIntoView({ behavior: 'smooth' });
}

function cancelWeightEdit() {
    document.getElementById('weightInput').value = '';
    document.getElementById('waistInput').value = '';
    document.getElementById('bowelInput').value = '';
    document.getElementById('weightNote').value = '';
    document.getElementById('weightDate').value = formatDate(new Date());
    document.getElementById('weightEditId').value = '';
    document.getElementById('weightSaveBtn').textContent = '保存记录';
    document.getElementById('weightCancelBtn').style.display = 'none';
}

function deleteWeightRecord(index) {
    if (!confirm('确定删除这条体重记录吗？')) return;
    const records = Storage.get('weightRecords', []);
    records.splice(index, 1);
    Storage.set('weightRecords', records);
    renderWeight();
}

// ===== 胎心 =====
function renderFetal() {
    renderMovementRecords();
    renderMonitorRecords();
}

function renderMovementRecords() {
    const records = Storage.get('movementRecords', []);

    const recordsEl = document.getElementById('movementRecords');
    recordsEl.innerHTML = [...records].reverse().map((r, i) => {
        const origIndex = records.length - 1 - i;
        return `
        <div class="movement-record">
            <span>${formatDate(new Date(r.date))} ${new Date(r.date).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
            <span>胎动 ${r.count} 次</span>
            <span>时长 ${r.duration}秒</span>
            <div class="movement-record-actions">
                <button onclick="deleteMovementRecord(${origIndex})" title="删除">🗑️</button>
            </div>
        </div>
    `}).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无记录</div>';
}

function deleteMovementRecord(index) {
    if (!confirm('确定删除这条胎动记录吗？')) return;
    const records = Storage.get('movementRecords', []);
    records.splice(index, 1);
    Storage.set('movementRecords', records);
    renderMovementRecords();
}

function startMovementTimer() {
    if (movementTimerInterval) return;

    movementTimerSeconds = 0;
    currentMovementCount = 0;
    document.getElementById('movementCount').textContent = '0';
    document.getElementById('startTimerBtn').textContent = '计时中...';
    document.getElementById('startTimerBtn').disabled = true;

    movementTimerInterval = setInterval(() => {
        movementTimerSeconds++;
        const mins = Math.floor(movementTimerSeconds / 60);
        const secs = movementTimerSeconds % 60;
        document.getElementById('movementTimer').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        if (movementTimerSeconds >= 60) {
            stopMovementTimer();
        }
    }, 1000);
}

function stopMovementTimer() {
    if (movementTimerInterval) {
        clearInterval(movementTimerInterval);
        movementTimerInterval = null;
    }
    document.getElementById('startTimerBtn').textContent = '开始60秒计时';
    document.getElementById('startTimerBtn').disabled = false;

    // 保存记录
    if (currentMovementCount > 0) {
        const records = Storage.get('movementRecords', []);
        records.push({
            date: new Date().toISOString(),
            count: currentMovementCount,
            duration: movementTimerSeconds
        });
        Storage.set('movementRecords', records);
        renderMovementRecords();
    }
}

function recordMovement() {
    if (!movementTimerInterval) {
        startMovementTimer();
    }
    currentMovementCount++;
    document.getElementById('movementCount').textContent = currentMovementCount;
}

function renderMonitorRecords() {
    const records = Storage.get('monitorRecords', []);
    const recordsEl = document.getElementById('monitorRecords');
    recordsEl.innerHTML = [...records].reverse().map((r, i) => {
        const origIndex = records.length - 1 - i;
        return `
        <div class="monitor-record">
            <div class="monitor-record-header">
                <span class="monitor-record-date">${formatDate(new Date(r.date))}</span>
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="monitor-record-time">${r.startTime || ''}</span>
                    <div class="movement-record-actions">
                        <button onclick="editMonitorRecord(${origIndex})" title="编辑">✏️</button>
                        <button onclick="deleteMonitorRecord(${origIndex})" title="删除">🗑️</button>
                    </div>
                </div>
            </div>
            <div class="monitor-record-details">
                <div class="monitor-record-detail">
                    <span class="monitor-record-detail-label">监护时长</span>
                    <span class="monitor-record-detail-value">${r.duration}分钟</span>
                </div>
                <div class="monitor-record-detail">
                    <span class="monitor-record-detail-label">基线心率</span>
                    <span class="monitor-record-detail-value">${r.heartRate}次/分</span>
                </div>
                <div class="monitor-record-detail">
                    <span class="monitor-record-detail-label">胎动次数</span>
                    <span class="monitor-record-detail-value">${r.movementCount}次</span>
                </div>
                <div class="monitor-record-detail">
                    <span class="monitor-record-detail-label">宫缩</span>
                    <span class="monitor-record-detail-value">${r.contraction ? '有' : '无'}</span>
                </div>
            </div>
            ${r.doctorNote ? `<div class="monitor-record-note">医生评语: ${r.doctorNote}</div>` : ''}
            ${r.note ? `<div class="monitor-record-note">备注: ${r.note}</div>` : ''}
        </div>
    `}).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无记录</div>';
}

function editMonitorRecord(index) {
    const records = Storage.get('monitorRecords', []);
    const r = records[index];
    if (!r) return;

    showModal('编辑胎心监护记录', `
        <div class="modal-form">
            <div class="input-row">
                <div class="input-group">
                    <label>监护日期</label>
                    <input type="date" id="monitorDate" value="${r.date}">
                </div>
                <div class="input-group">
                    <label>开始时间</label>
                    <input type="time" id="monitorStartTime" value="${r.startTime || ''}">
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>监护时长(分钟)</label>
                    <input type="number" id="monitorDuration" value="${r.duration}">
                </div>
                <div class="input-group">
                    <label>基线心率</label>
                    <input type="number" id="monitorHeartRate" value="${r.heartRate}">
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>胎动次数</label>
                    <input type="number" id="monitorMovementCount" value="${r.movementCount}">
                </div>
                <div class="input-group">
                    <label>有无宫缩</label>
                    <select id="monitorContraction">
                        <option value="false" ${!r.contraction ? 'selected' : ''}>无</option>
                        <option value="true" ${r.contraction ? 'selected' : ''}>有</option>
                    </select>
                </div>
            </div>
            <div class="input-group">
                <label>医生评语</label>
                <input type="text" id="monitorDoctorNote" value="${r.doctorNote || ''}">
            </div>
            <div class="input-group">
                <label>个人备注</label>
                <input type="text" id="monitorNote" value="${r.note || ''}">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="saveEditMonitorRecord(${index})">保存</button>
            </div>
        </div>
    `);
}

function saveEditMonitorRecord(index) {
    const records = Storage.get('monitorRecords', []);
    records[index] = {
        ...records[index],
        date: document.getElementById('monitorDate').value,
        startTime: document.getElementById('monitorStartTime').value,
        duration: document.getElementById('monitorDuration').value,
        heartRate: document.getElementById('monitorHeartRate').value,
        movementCount: document.getElementById('monitorMovementCount').value,
        contraction: document.getElementById('monitorContraction').value === 'true',
        doctorNote: document.getElementById('monitorDoctorNote').value,
        note: document.getElementById('monitorNote').value
    };
    Storage.set('monitorRecords', records);
    closeModal();
    renderFetal();
}

function deleteMonitorRecord(index) {
    if (!confirm('确定删除这条胎心监护记录吗？')) return;
    const records = Storage.get('monitorRecords', []);
    records.splice(index, 1);
    Storage.set('monitorRecords', records);
    renderFetal();
}

function showAddMonitorModal() {
    showModal('添加胎心监护记录', `
        <div class="modal-form">
            <div class="input-row">
                <div class="input-group">
                    <label>监护日期</label>
                    <input type="date" id="monitorDate" value="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="input-group">
                    <label>开始时间</label>
                    <input type="time" id="monitorStartTime">
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>监护时长(分钟)</label>
                    <input type="number" id="monitorDuration" placeholder="20">
                </div>
                <div class="input-group">
                    <label>基线心率</label>
                    <input type="number" id="monitorHeartRate" placeholder="140">
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>胎动次数</label>
                    <input type="number" id="monitorMovementCount" placeholder="3">
                </div>
                <div class="input-group">
                    <label>有无宫缩</label>
                    <select id="monitorContraction">
                        <option value="false">无</option>
                        <option value="true">有</option>
                    </select>
                </div>
            </div>
            <div class="input-group">
                <label>医生评语</label>
                <input type="text" id="monitorDoctorNote" placeholder="医生评价">
            </div>
            <div class="input-group">
                <label>个人备注</label>
                <input type="text" id="monitorNote" placeholder="个人备注">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addMonitorRecord()">保存</button>
            </div>
        </div>
    `);
}

function addMonitorRecord() {
    const records = Storage.get('monitorRecords', []);
    records.push({
        id: Date.now(),
        date: document.getElementById('monitorDate').value,
        startTime: document.getElementById('monitorStartTime').value,
        duration: document.getElementById('monitorDuration').value,
        heartRate: document.getElementById('monitorHeartRate').value,
        movementCount: document.getElementById('monitorMovementCount').value,
        contraction: document.getElementById('monitorContraction').value === 'true',
        doctorNote: document.getElementById('monitorDoctorNote').value,
        note: document.getElementById('monitorNote').value
    });
    Storage.set('monitorRecords', records);
    closeModal();
    renderFetal();
}

// ===== 产检 =====
function renderCheckup() {
    const appointments = Storage.get('appointments', []);
    const today = new Date();

    // 找到最近的未来预约
    const upcoming = appointments
        .filter(a => new Date(a.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

    if (upcoming) {
        const daysTo = Math.floor((new Date(upcoming.date) - today) / (1000 * 60 * 60 * 24));
        document.getElementById('checkupCountdown').textContent = `${daysTo}天`;
        document.getElementById('checkupDetail').textContent = `${upcoming.date} · ${upcoming.hospital} · ${upcoming.project}`;
    } else {
        document.getElementById('checkupCountdown').textContent = '--';
        document.getElementById('checkupDetail').textContent = '暂无预约';
    }

    // 预约列表
    const appointmentList = document.getElementById('appointmentList');
    appointmentList.innerHTML = [...appointments].sort((a, b) => new Date(a.date) - new Date(b.date)).map(a => {
        const date = new Date(a.date);
        const daysTo = Math.floor((date - today) / (1000 * 60 * 60 * 24));
        return `
            <div class="appointment-item">
                <div class="appointment-item-left">
                    <div class="appointment-item-date">
                        <div class="appointment-item-date-day">${date.getDate()}</div>
                        <div class="appointment-item-date-month">${date.getMonth() + 1}月</div>
                    </div>
                    <div class="appointment-item-info">
                        <div class="appointment-item-hospital">${a.hospital}</div>
                        <div class="appointment-item-project">${a.project} · ${a.time || '待定'}</div>
                    </div>
                </div>
                <div class="appointment-item-right">
                    <div class="appointment-item-countdown">${daysTo >= 0 ? daysTo + '天后' : '已过期'}</div>
                    <button class="appointment-item-delete" onclick="deleteAppointment(${a.id})">删除</button>
                </div>
            </div>
        `;
    }).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无预约</div>';
}

function renderReports() {
    const reports = Storage.get('reports', []);
    const reportList = document.getElementById('reportList');
    reportList.innerHTML = [...reports].reverse().map(r => `
        <div class="report-item">
            <div class="report-item-header">
                <span class="report-item-title">${r.title || '产检报告'}</span>
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="report-item-date">${r.date}</span>
                    <button onclick="deleteReport(${r.id})" style="background:none;border:none;cursor:pointer;font-size:14px;" title="删除">🗑️</button>
                </div>
            </div>
            ${r.images ? `
            <div class="report-images" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                ${r.images.map(img => `<img src="${img}" onclick="window.open('${img}')" style="width:80px;height:80px;object-fit:cover;border-radius:8px;cursor:pointer;">`).join('')}
            </div>
            ` : ''}
            ${r.bpd || r.hc || r.ac || r.fl ? `
            <div class="report-item-metrics">
                <div class="report-metric">
                    <div class="report-metric-label">BPD双顶径</div>
                    <div class="report-metric-value">${r.bpd || '--'}cm</div>
                    <div class="report-metric-ref">孕${r.week || '--'}周参考: ${getStandardRef(r.week, 'bpd')}</div>
                </div>
                <div class="report-metric">
                    <div class="report-metric-label">HC头围</div>
                    <div class="report-metric-value">${r.hc || '--'}cm</div>
                    <div class="report-metric-ref">参考: ${getStandardRef(r.week, 'hc')}</div>
                </div>
                <div class="report-metric">
                    <div class="report-metric-label">AC腹围</div>
                    <div class="report-metric-value">${r.ac || '--'}cm</div>
                    <div class="report-metric-ref">参考: ${getStandardRef(r.week, 'ac')}</div>
                </div>
                <div class="report-metric">
                    <div class="report-metric-label">FL股骨长</div>
                    <div class="report-metric-value">${r.fl || '--'}cm</div>
                    <div class="report-metric-ref">参考: ${getStandardRef(r.week, 'fl')}</div>
                </div>
                <div class="report-metric">
                    <div class="report-metric-label">预估体重</div>
                    <div class="report-metric-value">${r.estWeight || '--'}g</div>
                    <div class="report-metric-ref">${r.week ? '孕' + r.week + '周' : ''}</div>
                </div>
            </div>
            ` : ''}
            ${r.note ? `<div style="margin-top:8px;font-size:13px;color:var(--text-secondary);">${r.note}</div>` : ''}
        </div>
    `).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无报告</div>';
}

function getStandardRef(week, type) {
    if (!week) return '--';
    const w = parseInt(week);
    const standards = {
        bpd: BPD_STANDARD,
        hc: { 12: 7.0, 16: 12.0, 20: 17.0, 24: 22.0, 28: 26.0, 32: 29.0, 36: 31.5, 40: 33.5 },
        ac: AC_STANDARD,
        fl: FL_STANDARD
    };
    const data = standards[type];
    if (!data) return '--';
    const keys = Object.keys(data).map(Number).sort((a,b) => a-b);
    let ref = data[keys[0]];
    for (let k of keys) {
        if (w >= k) ref = data[k];
    }
    const unit = type === 'bpd' || type === 'fl' ? 'cm' : 'cm';
    return `${ref}${unit}`;
}

function deleteReport(id) {
    if (!confirm('确定删除这条报告吗？')) return;
    const reports = Storage.get('reports', []).filter(r => r.id !== id);
    Storage.set('reports', reports);
    renderReports();
}

function showAddAppointmentModal() {
    showModal('添加产检预约', `
        <div class="modal-form">
            <div class="input-row">
                <div class="input-group">
                    <label>预约日期</label>
                    <input type="date" id="appointmentDate" value="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="input-group">
                    <label>预约时间</label>
                    <input type="time" id="appointmentTime">
                </div>
            </div>
            <div class="input-group">
                <label>医院</label>
                <input type="text" id="appointmentHospital" placeholder="例如：妇幼保健院">
            </div>
            <div class="input-group">
                <label>检查项目</label>
                <select id="appointmentProject">
                    <option value="B超">B超</option>
                    <option value="大排畸">大排畸</option>
                    <option value="血常规">血常规</option>
                    <option value="铁蛋白">铁蛋白</option>
                    <option value="胎心监护">胎心监护</option>
                    <option value="其他">其他</option>
                </select>
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addAppointment()">保存</button>
            </div>
        </div>
    `);
}

function addAppointment() {
    const appointments = Storage.get('appointments', []);
    appointments.push({
        id: Date.now(),
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        hospital: document.getElementById('appointmentHospital').value,
        project: document.getElementById('appointmentProject').value
    });
    Storage.set('appointments', appointments);
    closeModal();
    renderCheckup();
}

function deleteAppointment(id) {
    if (!confirm('确定删除这个预约吗？')) return;
    const appointments = Storage.get('appointments', []).filter(a => a.id !== id);
    Storage.set('appointments', appointments);
    renderCheckup();
}

function showAddReportModal() {
    // 计算当前孕周
    const lmp = new Date(Storage.get('lmpDate', DEFAULT_DATA.lmpDate));
    const today = new Date();
    const currentWeek = Math.floor((today - lmp) / (1000 * 60 * 60 * 24) / 7);

    showModal('记录产检报告', `
        <div class="modal-form">
            <div class="input-group">
                <label>报告日期</label>
                <input type="date" id="reportDate" value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="input-group">
                <label>报告标题</label>
                <input type="text" id="reportTitle" placeholder="例如：大排畸B超">
            </div>
            <div class="input-group">
                <label>当前孕周</label>
                <input type="number" id="reportWeek" min="1" max="42" value="${currentWeek || ''}" placeholder="例如：24">
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>双顶径BPD (cm)</label>
                    <input type="number" id="reportBPD" step="0.01" placeholder="例如：5.2">
                </div>
                <div class="input-group">
                    <label>头围HC (cm)</label>
                    <input type="number" id="reportHC" step="0.01" placeholder="例如：18.0">
                </div>
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>腹围AC (cm)</label>
                    <input type="number" id="reportAC" step="0.01" placeholder="例如：18.5">
                </div>
                <div class="input-group">
                    <label>股骨长FL (cm)</label>
                    <input type="number" id="reportFL" step="0.01" placeholder="例如：3.8">
                </div>
            </div>
            <div class="input-group">
                <label>预估体重 (g)</label>
                <input type="number" id="reportEstWeight" placeholder="例如：350">
            </div>
            <div class="input-group">
                <label>图片上传（粘贴图片URL或Base64，多个用换行分隔）</label>
                <textarea id="reportImages" placeholder="https://example.com/b超.jpg" style="min-height:60px;"></textarea>
            </div>
            <div class="input-group">
                <label>备注</label>
                <input type="text" id="reportNote" placeholder="其他备注">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addReport()">保存</button>
            </div>
        </div>
    `);
}

function addReport() {
    const imagesText = document.getElementById('reportImages').value.trim();
    const images = imagesText ? imagesText.split('\n').map(s => s.trim()).filter(s => s) : null;

    const reports = Storage.get('reports', []);
    reports.push({
        id: Date.now(),
        date: document.getElementById('reportDate').value,
        title: document.getElementById('reportTitle').value,
        week: document.getElementById('reportWeek').value,
        bpd: document.getElementById('reportBPD').value,
        hc: document.getElementById('reportHC').value,
        ac: document.getElementById('reportAC').value,
        fl: document.getElementById('reportFL').value,
        estWeight: document.getElementById('reportEstWeight').value,
        images: images,
        note: document.getElementById('reportNote').value
    });
    Storage.set('reports', reports);
    closeModal();
    renderReports();
}

// ===== 记账 =====
function renderAccounting() {
    const transactions = Storage.get('transactions', []);
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // 本月数据
    const monthTransactions = transactions.filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const monthIncome = monthTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const monthExpense = monthTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    document.getElementById('monthBalance').textContent = `¥${(monthIncome - monthExpense).toFixed(2)}`;
    document.getElementById('monthIncome').textContent = `¥${monthIncome.toFixed(2)}`;
    document.getElementById('monthExpense').textContent = `¥${monthExpense.toFixed(2)}`;

    // 快捷分类渲染
    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    const categoryGrid = document.getElementById('categoryGrid');
    categoryGrid.innerHTML = categories.map(c => `
        <div class="category-item" onclick="quickAddTransaction('${c.name}', 'expense')">
            <span class="category-icon">${c.icon}</span>
            <span class="category-name">${c.name}</span>
        </div>
    `).join('');

    // 月份筛选器
    const months = [...new Set(transactions.map(t => t.date.substring(0, 7)))].sort().reverse();
    const monthFilter = document.getElementById('billMonthFilter');
    monthFilter.innerHTML = months.map(m => `<option value="${m}">${m}</option>`).join('') || '<option value="">无记录</option>';

    renderBills();
    renderStats();
}

function renderBills() {
    const transactions = Storage.get('transactions', []);
    const typeFilter = document.getElementById('billTypeFilter')?.value || 'all';
    const monthFilter = document.getElementById('billMonthFilter')?.value || '';

    let filtered = transactions;
    if (typeFilter !== 'all') {
        filtered = filtered.filter(t => t.type === typeFilter);
    }
    if (monthFilter) {
        filtered = filtered.filter(t => t.date.startsWith(monthFilter));
    }

    const billList = document.getElementById('billList');
    billList.innerHTML = [...filtered].reverse().map(t => `
        <div class="bill-item">
            <div class="bill-item-left">
                <div class="bill-item-name">${t.name}</div>
                <div class="bill-item-meta">${t.date} · ${t.category}${t.note ? ' · ' + t.note : ''}</div>
            </div>
            <div class="bill-item-amount ${t.type}">
                ${t.type === 'income' ? '+' : '-'}¥${t.amount.toFixed(2)}
            </div>
        </div>
    `).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无账单</div>';
}

function renderStats() {
    const transactions = Storage.get('transactions', []);
    const today = new Date();

    let filtered = transactions;
    if (statsPeriod === 'week') {
        const weekAgo = new Date(today - 7 * 24 * 60 * 60 * 1000);
        filtered = transactions.filter(t => new Date(t.date) >= weekAgo);
    } else if (statsPeriod === 'month') {
        filtered = transactions.filter(t => {
            const d = new Date(t.date);
            return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
        });
    } else if (statsPeriod === 'year') {
        filtered = transactions.filter(t => new Date(t.date).getFullYear() === today.getFullYear());
    }

    const expenses = filtered.filter(t => t.type === 'expense');

    // 分类统计
    const categoryData = {};
    expenses.forEach(t => {
        categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
    });

    // 饼图
    const pieCtx = document.getElementById('expensePieChart');
    if (expensePieChart) expensePieChart.destroy();
    expensePieChart = new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categoryData),
            datasets: [{
                data: Object.values(categoryData),
                backgroundColor: ['#8fb9a8', '#e8d5b7', '#d4c5e8', '#c5d8e8', '#e8c5c5', '#c5e8d4', '#e8e8c5', '#d4d4d4']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });

    // 趋势图（近7天）
    const trendData = {};
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today - i * 24 * 60 * 60 * 1000);
        const dateStr = formatDate(d);
        trendData[dateStr] = 0;
    }
    expenses.forEach(t => {
        const dateStr = t.date;
        if (trendData[dateStr] !== undefined) {
            trendData[dateStr] += t.amount;
        }
    });

    const trendCtx = document.getElementById('expenseTrendChart');
    if (expenseTrendChart) expenseTrendChart.destroy();
    expenseTrendChart = new Chart(trendCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(trendData),
            datasets: [{
                label: '支出',
                data: Object.values(trendData),
                backgroundColor: '#8fb9a8'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // 排行榜
    const ranking = Object.entries(categoryData).sort((a, b) => b[1] - a[1]);
    document.getElementById('expenseRanking').innerHTML = ranking.map((r, i) => `
        <div class="ranking-item">
            <div class="ranking-rank ${i < 3 ? 'top' : ''}">${i + 1}</div>
            <div class="ranking-name">${r[0]}</div>
            <div class="ranking-amount">¥${r[1].toFixed(2)}</div>
        </div>
    `).join('') || '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无数据</div>';
}

function changeStatsPeriod(period) {
    statsPeriod = period;
    document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    renderStats();
}

function showTransactionModal(type) {
    const typeName = type === 'income' ? '收入' : '支出';
    const customCats = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    const categories = type === 'expense' 
        ? customCats.map(c => c.name)
        : ['工资', '奖金', '红包', '其他'];

    showModal(`记${typeName}`, `
        <div class="modal-form">
            <div class="input-group">
                <label>金额</label>
                <input type="number" id="transAmount" step="0.01" placeholder="0.00">
            </div>
            <div class="input-group">
                <label>名称</label>
                <input type="text" id="transName" placeholder="例如：大排畸B超">
            </div>
            <div class="input-group">
                <label>分类</label>
                <select id="transCategory">
                    ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
                </select>
            </div>
            <div class="input-group">
                <label>日期</label>
                <input type="date" id="transDate" value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="input-group">
                <label>备注</label>
                <input type="text" id="transNote" placeholder="可选">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addTransaction('${type}')">保存</button>
            </div>
        </div>
    `);
}

function quickAddTransaction(category, type) {
    showTransactionModal(type);
    setTimeout(() => {
        const select = document.getElementById('transCategory');
        if (select) select.value = category;
    }, 100);
}

function addTransaction(type) {
    const amount = parseFloat(document.getElementById('transAmount').value);
    const name = document.getElementById('transName').value.trim();
    const category = document.getElementById('transCategory').value;
    const date = document.getElementById('transDate').value;
    const note = document.getElementById('transNote').value;

    if (!amount || isNaN(amount) || !name) {
        alert('请填写完整信息');
        return;
    }

    const transactions = Storage.get('transactions', []);
    transactions.push({
        id: Date.now(),
        type,
        amount,
        name,
        category,
        date,
        note
    });
    Storage.set('transactions', transactions);
    closeModal();
    renderAccounting();
}

function showCategoryManagerModal() {
    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    showModal('管理快捷分类', `
        <div class="modal-form">
            <div class="category-manager-list" id="categoryManagerList">
                ${categories.map((c, i) => `
                    <div class="category-manager-item">
                        <input type="text" class="cat-name-input" value="${c.name}" data-index="${i}">
                        <input type="text" class="cat-icon-input" value="${c.icon}" data-index="${i}" placeholder="图标" style="width:50px;text-align:center;">
                        <button class="btn-text" onclick="deleteCategory(${i})" style="color:var(--danger);">删除</button>
                    </div>
                `).join('')}
            </div>
            <div class="input-row">
                <div class="input-group">
                    <label>名称</label>
                    <input type="text" id="newCatName" placeholder="分类名称">
                </div>
                <div class="input-group">
                    <label>图标</label>
                    <input type="text" id="newCatIcon" placeholder="🏥">
                </div>
            </div>
            <button class="btn-secondary" onclick="addCategory()" style="width:100%;">+ 添加新分类</button>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="saveCategories()">保存全部</button>
            </div>
        </div>
    `);
}

function addCategory() {
    const name = document.getElementById('newCatName').value.trim();
    const icon = document.getElementById('newCatIcon').value.trim() || '📦';
    if (!name) return;

    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    categories.push({ name, icon });
    Storage.set('customCategories', categories);
    document.getElementById('newCatName').value = '';
    document.getElementById('newCatIcon').value = '';
    showCategoryManagerModal(); // refresh modal
}

function deleteCategory(index) {
    if (!confirm('确定删除这个分类吗？')) return;
    const categories = Storage.get('customCategories', DEFAULT_DATA.customCategories);
    categories.splice(index, 1);
    Storage.set('customCategories', categories);
    showCategoryManagerModal();
}

function saveCategories() {
    const nameInputs = document.querySelectorAll('.cat-name-input');
    const iconInputs = document.querySelectorAll('.cat-icon-input');
    const categories = [];
    nameInputs.forEach((input, i) => {
        const name = input.value.trim();
        if (name) {
            categories.push({
                name: name,
                icon: iconInputs[i]?.value?.trim() || '📦'
            });
        }
    });
    Storage.set('customCategories', categories);
    closeModal();
    renderAccounting();
}

// ===== 物品准备 =====
function renderItems() {
    const items = Storage.get('items', DEFAULT_DATA.items);

    // 渲染各分类
    const categories = {
        mom: ['momItems', 'wardItems', 'docItems', 'miscItems'],
        baby: ['babyEssential', 'babyFeeding', 'babyCare', 'babyClothes', 'babyTravel', 'babyMedicine']
    };

    Object.entries(categories).forEach(([tab, lists]) => {
        lists.forEach(listKey => {
            const el = document.getElementById(listKey);
            if (!el) return;
            const list = items[tab][listKey] || [];
            el.innerHTML = list.map((item, index) => `
                <div class="item-row ${item.checked ? 'checked' : ''}">
                    <div class="item-checkbox ${item.checked ? 'checked' : ''}" onclick="toggleItem('${tab}', '${listKey}', ${index})">
                        ${item.checked ? '✓' : ''}
                    </div>
                    <span class="item-name">${item.name}</span>
                    ${item.stock !== undefined ? `
                        <div style="display:flex;align-items:center;gap:4px;">
                            <button onclick="adjustStock('${tab}', '${listKey}', ${index}, -1)" style="background:none;border:none;cursor:pointer;font-size:16px;">-</button>
                            <span style="font-size:12px;min-width:20px;text-align:center;">${item.stock}</span>
                            <button onclick="adjustStock('${tab}', '${listKey}', ${index}, 1)" style="background:none;border:none;cursor:pointer;font-size:16px;">+</button>
                        </div>
                    ` : ''}
                    <button class="item-delete" onclick="deleteItem('${tab}', '${listKey}', ${index})">🗑️</button>
                </div>
            `).join('');
        });
    });
}

function toggleItem(tab, listKey, index) {
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey][index].checked = !items[tab][listKey][index].checked;
    Storage.set('items', items);
    renderItems();
}

function adjustStock(tab, listKey, index, delta) {
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey][index].stock = Math.max(0, (items[tab][listKey][index].stock || 0) + delta);
    Storage.set('items', items);
    renderItems();
}

function deleteItem(tab, listKey, index) {
    if (!confirm('确定删除这个物品吗？')) return;
    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey].splice(index, 1);
    Storage.set('items', items);
    renderItems();
}

function showAddItemModal(tab, listKey) {
    showModal('添加物品', `
        <div class="modal-form">
            <div class="input-group">
                <label>物品名称</label>
                <input type="text" id="newItemName" placeholder="物品名称">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addItem('${tab}', '${listKey}')">添加</button>
            </div>
        </div>
    `);
}

function addItem(tab, listKey) {
    const name = document.getElementById('newItemName').value.trim();
    if (!name) return;

    const items = Storage.get('items', DEFAULT_DATA.items);
    items[tab][listKey].push({
        name,
        checked: false,
        status: '待选购',
        stock: 0
    });
    Storage.set('items', items);
    closeModal();
    renderItems();
}

// ===== 备忘录 =====
function renderMemos() {
    const memos = Storage.get('memos', []);
    const memoList = document.getElementById('memoList');
    memoList.innerHTML = [...memos].reverse().map(m => `
        <div class="memo-item">
            <div class="memo-item-header">
                <span class="memo-item-date">${formatDate(new Date(m.date))} ${new Date(m.date).toLocaleTimeString('zh-CN')}</span>
                <div class="memo-item-actions">
                    <button onclick="editMemo(${m.id})">✏️</button>
                    <button onclick="deleteMemo(${m.id})">🗑️</button>
                </div>
            </div>
            <div class="memo-item-content">${escapeHtml(m.content)}</div>
            ${m.images ? `<div class="memo-item-images">${m.images.map(img => `<img src="${img}" onclick="window.open('${img}')">`).join('')}</div>` : ''}
        </div>
    `).join('') || '<div style="text-align:center;color:var(--text-light);padding:40px;">暂无备忘录</div>';
}

function showAddMemoModal() {
    showModal('新建备忘录', `
        <div class="modal-form">
            <div class="input-group">
                <label>内容</label>
                <textarea id="memoContent" placeholder="记录重要事项..."></textarea>
            </div>
            <div class="input-group">
                <label>图片链接（可选，多个用逗号分隔）</label>
                <input type="text" id="memoImages" placeholder="图片URL">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="addMemo()">保存</button>
            </div>
        </div>
    `);
}

function addMemo() {
    const content = document.getElementById('memoContent').value.trim();
    if (!content) return;

    const imagesStr = document.getElementById('memoImages').value.trim();
    const images = imagesStr ? imagesStr.split(',').map(s => s.trim()).filter(s => s) : null;

    const memos = Storage.get('memos', []);
    memos.push({
        id: Date.now(),
        date: new Date().toISOString(),
        content,
        images
    });
    Storage.set('memos', memos);
    closeModal();
    renderMemos();
}

function editMemo(id) {
    const memos = Storage.get('memos', []);
    const memo = memos.find(m => m.id === id);
    if (!memo) return;

    showModal('编辑备忘录', `
        <div class="modal-form">
            <div class="input-group">
                <label>内容</label>
                <textarea id="editMemoContent">${escapeHtml(memo.content)}</textarea>
            </div>
            <div class="input-group">
                <label>图片链接</label>
                <input type="text" id="editMemoImages" value="${memo.images ? memo.images.join(', ') : ''}">
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="saveEditMemo(${id})">保存</button>
            </div>
        </div>
    `);
}

function saveEditMemo(id) {
    const memos = Storage.get('memos', []);
    const memo = memos.find(m => m.id === id);
    if (!memo) return;

    memo.content = document.getElementById('editMemoContent').value.trim();
    const imagesStr = document.getElementById('editMemoImages').value.trim();
    memo.images = imagesStr ? imagesStr.split(',').map(s => s.trim()).filter(s => s) : null;

    Storage.set('memos', memos);
    closeModal();
    renderMemos();
}

function deleteMemo(id) {
    if (!confirm('确定删除这条备忘录吗？')) return;
    const memos = Storage.get('memos', []).filter(m => m.id !== id);
    Storage.set('memos', memos);
    renderMemos();
}

// ===== 工具函数 =====
function showModal(title, content) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

function formatDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== 数据导出/导入 =====
const DATA_KEYS = [
    'lmpDate', 'prePregnancyWeight', 'supplements', 'supplementRecords',
    'weightRecords', 'movementRecords', 'monitorRecords',
    'appointments', 'reports', 'transactions', 'budget',
    'customCategories', 'items', 'memos'
];

function exportAllData() {
    const backup = {};
    DATA_KEYS.forEach(key => {
        backup[key] = Storage.get(key, DEFAULT_DATA[key]);
    });
    backup._exportDate = new Date().toISOString();
    backup._appVersion = '1.0';

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `孕期工作台备份_${formatDate(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function importAllData(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!confirm('导入将覆盖当前所有数据，确定继续吗？')) {
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backup = JSON.parse(e.target.result);
            let importedCount = 0;
            DATA_KEYS.forEach(key => {
                if (backup[key] !== undefined) {
                    Storage.set(key, backup[key]);
                    importedCount++;
                }
            });
            alert(`数据恢复成功！共导入 ${importedCount} 项数据。\n页面将自动刷新。`);
            location.reload();
        } catch (err) {
            alert('文件格式错误，无法导入。请确认是孕期工作台导出的 .json 备份文件。');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

// 点击遮罩关闭模态框
document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) {
        closeModal();
    }
});

// 启动
document.addEventListener('DOMContentLoaded', init);
