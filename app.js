// ===================================
// STATE MANAGEMENT
// ===================================
let state = {
    transactions: [],
    budgets: {}, // { category: limitAmount }
    customCategories: [],
    theme: 'light',
    currentFilter: 'all'
};

const defaultCategories = [
    'Food', 'Transport', 'Bills', 'Entertainment',
    'Shopping', 'Health', 'Education', 'Salary',
    'Freelance', 'Investment', 'Other'
];

let editingId = null;
let charts = {
    category: null,
    balance: null
};

// ===================================
// DOM ELEMENTS
// ===================================
const elements = {
    // Views
    views: document.querySelectorAll('.app-view'),
    navItems: document.querySelectorAll('.nav-item'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebar: document.querySelector('.sidebar'),

    // Modals
    transactionModal: document.getElementById('transactionModal'),
    budgetModal: document.getElementById('budgetModal'),
    transactionForm: document.getElementById('transactionForm'),
    budgetForm: document.getElementById('budgetForm'),
    modals: document.querySelectorAll('.modal'),
    closeButtons: document.querySelectorAll('.modal-close'),

    // Inputs & Buttons
    openAddModalBtn: document.getElementById('openAddModalBtn'),
    addBudgetBtn: document.getElementById('addBudgetBtn'),
    cancelTransactionBtn: document.getElementById('cancelTransactionBtn'),
    searchInput: document.getElementById('searchInput'),
    filterSelect: document.getElementById('filter'),
    newCategoryInput: document.getElementById('newCategoryInput'),
    addCategoryBtn: document.getElementById('addCategoryBtn'),
    clearDataBtn: document.getElementById('clearDataBtn'),
    themeToggle: document.getElementById('themeToggle'),
    exportBtn: document.getElementById('exportBtn'),

    // Lists & Displays
    transactionsList: document.getElementById('transactionsList'),
    recentList: document.getElementById('recentList'),
    budgetsList: document.getElementById('budgetsList'),
    customCategoriesList: document.getElementById('customCategoriesList'),
    totalBalance: document.getElementById('totalBalance'),
    totalIncome: document.getElementById('totalIncome'),
    totalExpense: document.getElementById('totalExpense'),

    // Selects
    categorySelect: document.getElementById('category'),
    budgetCategorySelect: document.getElementById('budgetCategory')
};

// ===================================
// INITIALIZATION
// ===================================
function init() {
    loadState();
    setupEventListeners();
    updateUI();

    // Default to today
    document.getElementById('date').valueAsDate = new Date();
}

function loadState() {
    const stored = localStorage.getItem('finTrackClickState');
    if (stored) {
        state = { ...state, ...JSON.parse(stored) };
    }

    // Apply Theme
    if (state.theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

function saveState() {
    localStorage.setItem('finTrackClickState', JSON.stringify(state));
    updateUI();
}

// ===================================
// EVENT LISTENERS
// ===================================
function setupEventListeners() {
    // Navigation
    elements.navItems.forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    elements.mobileMenuBtn.addEventListener('click', () => {
        elements.sidebar.classList.toggle('active');
    });

    // Modals
    elements.openAddModalBtn.addEventListener('click', () => openTransactionModal());
    elements.addBudgetBtn.addEventListener('click', () => openBudgetModal());
    elements.cancelTransactionBtn.addEventListener('click', closeModals);

    elements.closeButtons.forEach(btn => btn.addEventListener('click', closeModals));
    elements.modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModals();
        });
    });

    // Forms
    elements.transactionForm.addEventListener('submit', handleTransactionSubmit);
    elements.budgetForm.addEventListener('submit', handleBudgetSubmit);

    // Filters & Search
    elements.searchInput.addEventListener('input', renderTransactions);
    elements.filterSelect.addEventListener('change', renderTransactions);

    // Settings
    elements.addCategoryBtn.addEventListener('click', addCustomCategory);
    elements.clearDataBtn.addEventListener('click', clearAllData);
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.exportBtn.addEventListener('click', exportCSV);
}

// ===================================
// VIEW MANAGEMENT
// ===================================
function switchView(viewId) {
    // Update active state on buttons
    elements.navItems.forEach(btn => {
        if (btn.dataset.view === viewId) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    // Show active view
    elements.views.forEach(view => {
        if (view.id === `view-${viewId}`) view.classList.add('active');
        else view.classList.remove('active');
    });

    // Close mobile menu if open
    elements.sidebar.classList.remove('active');
}

function openTransactionModal(editId = null) {
    elements.transactionModal.classList.add('active');
    populateCategorySelects();

    if (editId) {
        const t = state.transactions.find(x => x.id === editId);
        document.getElementById('modalTitle').textContent = 'Edit Transaction';
        document.getElementById('transactionId').value = t.id;
        document.getElementById('description').value = t.description;
        document.getElementById('amount').value = t.amount;
        document.getElementById('type').value = t.type;
        document.getElementById('category').value = t.category;
        document.getElementById('date').value = t.date;
        editingId = editId;
    } else {
        document.getElementById('modalTitle').textContent = 'Add Transaction';
        elements.transactionForm.reset();
        document.getElementById('date').valueAsDate = new Date();
        editingId = null;
    }
}

function openBudgetModal() {
    elements.budgetModal.classList.add('active');
    populateCategorySelects();
}

function closeModals() {
    elements.modals.forEach(m => m.classList.remove('active'));
}

// ===================================
// DATA LOGIC
// ===================================
function handleTransactionSubmit(e) {
    e.preventDefault();
    const formData = {
        id: editingId || Date.now().toString(),
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        type: document.getElementById('type').value,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value,
        timestamp: new Date().toISOString()
    };

    if (editingId) {
        const index = state.transactions.findIndex(t => t.id === editingId);
        state.transactions[index] = formData;
    } else {
        state.transactions.unshift(formData);
    }

    saveState();
    closeModals();
}

function handleBudgetSubmit(e) {
    e.preventDefault();
    const category = document.getElementById('budgetCategory').value;
    const amount = parseFloat(document.getElementById('budgetAmount').value);

    state.budgets[category] = amount;
    saveState();
    closeModals();
    document.getElementById('budgetForm').reset();
}

function addCustomCategory() {
    const val = elements.newCategoryInput.value.trim();
    if (val && !state.customCategories.includes(val) && !defaultCategories.includes(val)) {
        state.customCategories.push(val);
        elements.newCategoryInput.value = '';
        saveState();
    }
}

function deleteCategory(cat) {
    state.customCategories = state.customCategories.filter(c => c !== cat);
    // Also remove budgets associated? Maybe keep for history.
    saveState();
}

function clearAllData() {
    if (confirm('Are you sure? This deletes ALL history forever.')) {
        state.transactions = [];
        state.budgets = {};
        state.customCategories = [];
        saveState();
    }
}

// ===================================
// UI RENDERING
// ===================================
function updateUI() {
    renderBalance();
    renderTransactions(); // This handles both recent list and full list
    renderBudgets();
    renderCategoriesSettings();
    updateCharts();
}

function renderBalance() {
    const income = state.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    const expense = state.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    elements.totalIncome.textContent = formatMoney(income);
    elements.totalExpense.textContent = formatMoney(expense);
    elements.totalBalance.textContent = formatMoney(income - expense);
}

function renderTransactions() {
    const query = elements.searchInput.value.toLowerCase();
    const filter = elements.filterSelect.value;
    const now = new Date();

    let filtered = state.transactions.filter(t => {
        // Search Filter
        if (query && !t.description.toLowerCase().includes(query) && !t.category.toLowerCase().includes(query)) {
            return false;
        }

        // Time Filter
        const tDate = new Date(t.date);
        if (filter === 'week') {
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            if (tDate < weekAgo) return false;
        } else if (filter === 'month') {
            if (tDate.getMonth() !== now.getMonth() || tDate.getFullYear() !== now.getFullYear()) return false;
        }

        return true;
    });

    // Render Full List (Transactions View)
    elements.transactionsList.innerHTML = filtered.length ? filtered.map(t => `
        <div class="transaction-item" style="border-left: 4px solid var(--${t.type}-color)">
            <div class="mini-icon">${getCategoryEmoji(t.category)}</div>
            <div class="mini-details">
                <div class="mini-title">${t.description}</div>
                <div class="mini-date">${t.category} • ${new Date(t.date).toLocaleDateString()}</div>
            </div>
            <div class="mini-amount" style="color: var(--${t.type}-color)">
                ${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}
            </div>
            <button class="btn btn-secondary" style="padding: 4px 8px;" onclick="openTransactionModal('${t.id}')">✎</button>
            <button class="btn btn-secondary" style="padding: 4px 8px; color: red;" onclick="deleteTransaction('${t.id}')">🗑</button>
        </div>
    `).join('') : '<p style="text-align:center; color: #888;">No transactions found</p>';

    // Render Recent List (Dashboard View) - Top 5
    elements.recentList.innerHTML = state.transactions.slice(0, 5).map(t => `
        <div class="mini-item">
            <div class="mini-icon">${getCategoryEmoji(t.category)}</div>
            <div class="mini-details">
                <div class="mini-title">${t.description}</div>
                <div class="mini-date">${new Date(t.date).toLocaleDateString()}</div>
            </div>
            <div class="mini-amount" style="color: var(--${t.type}-color)">
                ${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}
            </div>
        </div>
    `).join('');
}

function deleteTransaction(id) {
    if (confirm('Delete transaction?')) {
        state.transactions = state.transactions.filter(t => t.id !== id);
        saveState();
    }
}

function renderBudgets() {
    const expensesByCategory = {};
    state.transactions.filter(t => t.type === 'expense').forEach(t => {
        // Simple simplified view: All time total for simplicity, or we could filter by current month
        // Let's filter by current month for Budgets to make sense
        const d = new Date(t.date);
        const now = new Date();
        if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) {
            expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
        }
    });

    const budgetsHTML = Object.keys(state.budgets).map(cat => {
        const limit = state.budgets[cat];
        const spent = expensesByCategory[cat] || 0;
        const percent = Math.min((spent / limit) * 100, 100);
        let statusClass = 'normal';
        if (percent > 90) statusClass = 'danger';
        else if (percent > 75) statusClass = 'warning';

        return `
            <div class="budget-card">
                <div class="budget-header">
                    <span class="budget-category">${getCategoryEmoji(cat)} ${cat}</span>
                    <span class="budget-amount">${formatMoney(spent)} / ${formatMoney(limit)}</span>
                </div>
                <div class="budget-progress-container">
                    <div class="budget-progress-bar ${statusClass}" style="width: ${percent}%"></div>
                </div>
                <div class="budget-stats">
                    <span>${percent.toFixed(0)}% Used</span>
                    <span>${formatMoney(limit - spent)} Left</span>
                </div>
                <button class="btn btn-secondary" style="margin-top: 10px; width: 100%; justify-content: center;" onclick="deleteBudget('${cat}')">Remove Budget</button>
            </div>
        `;
    }).join('');

    elements.budgetsList.innerHTML = budgetsHTML || `
    <div class="empty-state" style="text-align: center; color: #888; grid-column: span 3;">
        <p>No budgets found for this month.</p>
    </div>`;
}

function deleteBudget(cat) {
    delete state.budgets[cat];
    saveState();
}

function renderCategoriesSettings() {
    elements.customCategoriesList.innerHTML = state.customCategories.map(cat => `
        <span class="category-tag">
            ${cat}
            <span class="tag-remove" onclick="deleteCategory('${cat}')">&times;</span>
        </span>
    `).join('');
}

function populateCategorySelects() {
    const allCats = [...defaultCategories, ...state.customCategories];
    const opts = allCats.map(c => `<option value="${c}">${getCategoryEmoji(c)} ${c}</option>`).join('');

    elements.categorySelect.innerHTML = opts;

    // For Budget, only show existing categories or all? All is fine.
    elements.budgetCategorySelect.innerHTML = opts;
}

// ===================================
// CHARTS (Chart.js)
// ===================================
function updateCharts() {
    // Prevent errors if charts not loaded
    if (typeof Chart === 'undefined') return;

    // 1. Income vs Expense
    const income = state.transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
    const expense = state.transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);

    const ctxBalance = document.getElementById('balanceChart');
    if (charts.balance) charts.balance.destroy();

    charts.balance = new Chart(ctxBalance, {
        type: 'bar',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{
                label: 'Amount',
                data: [income, expense],
                backgroundColor: ['#10b981', '#ef4444'],
                borderRadius: 8
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });

    // 2. Categories
    const catData = {};
    state.transactions.filter(t => t.type === 'expense').forEach(t => {
        catData[t.category] = (catData[t.category] || 0) + t.amount;
    });

    const ctxCategory = document.getElementById('categoryChart');
    if (charts.category) charts.category.destroy();

    charts.category = new Chart(ctxCategory, {
        type: 'doughnut',
        data: {
            labels: Object.keys(catData),
            datasets: [{
                data: Object.values(catData),
                backgroundColor: [
                    '#667eea', '#764ba2', '#10b981', '#ef4444',
                    '#f59e0b', '#3b82f6', '#ec4899', '#8b5cf6'
                ],
                borderWidth: 0
            }]
        },
        options: {
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

// ===================================
// UTILS
// ===================================
function formatMoney(amount) {
    return 'Rs. ' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

function getCategoryEmoji(cat) {
    const map = {
        'Food': '🍔', 'Transport': '🚗', 'Bills': '💡',
        'Entertainment': '🎬', 'Shopping': '🛍️', 'Health': '⚕️',
        'Education': '📚', 'Salary': '💼', 'Freelance': '💻',
        'Investment': '📈', 'Other': '📌'
    };
    return map[cat] || '🏷️';
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    if (state.theme === 'dark') document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
    saveState();
}

function exportCSV() {
    const headers = ['Date', 'Description', 'Type', 'Category', 'Amount'];
    const rows = state.transactions.map(t =>
        [t.date, t.description, t.type, t.category, t.amount].join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "finance_data.csv");
    document.body.appendChild(link);
    link.click();
}

// Init
document.addEventListener('DOMContentLoaded', init);
window.deleteTransaction = deleteTransaction; // Expose to global for HTML onclick
window.deleteCategory = deleteCategory;
window.deleteBudget = deleteBudget;
window.openTransactionModal = openTransactionModal; // Expose edit function
