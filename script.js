
// =========================================
// 1. HTML 요소 가져오기
// =========================================

const loginSection = document.getElementById("login-section");
const appContent = document.getElementById("app-content");

const loginIdInput = document.getElementById("login-id");
const loginPasswordInput = document.getElementById("login-password");
const loginButton = document.getElementById("login-button");

const currentUserText = document.getElementById("current-user");
const logoutButton = document.getElementById("logout-button");

const dateInput = document.getElementById("date");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const detailInput = document.getElementById("detail");
const contentInput = document.getElementById("content");
const amountInput = document.getElementById("amount");

const detailGroup = document.getElementById("detail-group");
const addButton = document.getElementById("add-button");

const dailyCardsArea = document.getElementById("daily-cards");
const dailyDetail = document.getElementById("daily-detail");
const detailDateTitle = document.getElementById("detail-date-title");
const detailSummary = document.getElementById("detail-summary");
const detailTransactions = document.getElementById("detail-transactions");
const closeDetailButton = document.getElementById("close-detail-button");


// =========================================
// 2. 화면 영역 만들기
// =========================================

const overallTotalsArea = document.createElement("section");
overallTotalsArea.className = "daily-total-summary";
dailyCardsArea.insertAdjacentElement("afterend", overallTotalsArea);

const monthlyBudgetArea = document.createElement("section");
monthlyBudgetArea.className = "monthly-budget";
overallTotalsArea.insertAdjacentElement("afterend", monthlyBudgetArea);

const expenseStatisticsArea = document.createElement("section");
expenseStatisticsArea.className = "expense-statistics";
monthlyBudgetArea.insertAdjacentElement("afterend", expenseStatisticsArea);


// =========================================
// 3. 추가 디자인
// =========================================

const extraStyle = document.createElement("style");

extraStyle.textContent = `
    .statistics-cards {
        display: grid;
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 14px;
    }

    .statistics-card {
        min-width: 0;
        padding: 19px;
        border-radius: 14px;
        background: #f5f8f6;
    }

    .statistics-card.income-card { background: #eef5fc; }
    .statistics-card.expense-card { background: #fff1f0; }

    .statistics-card span {
        display: block;
        margin-bottom: 10px;
        color: #777;
        font-size: 13px;
    }

    .statistics-card strong {
        display: block;
        font-size: 21px;
        overflow-wrap: anywhere;
    }

    .statistics-income { color: #398bce; }
    .statistics-expense { color: #df6268; }

    .statistics-count {
        margin-top: 8px;
        color: #999;
        font-size: 12px;
    }

    .statistics-subtitle {
        margin: 27px 0 14px;
        color: #587d68;
        font-size: 17px;
    }

    .statistics-comparison,
    .statistics-highlight {
        margin-top: 17px;
        padding: 17px;
        border-radius: 13px;
        background: #f5f8f6;
    }

    .statistics-comparison-title,
    .statistics-highlight-label {
        margin-bottom: 10px;
        color: #888;
        font-size: 13px;
    }

    .statistics-comparison-main {
        margin-bottom: 10px;
        font-size: 19px;
        font-weight: bold;
    }

    .statistics-decrease { color: #25865a; }
    .statistics-increase { color: #dc5555; }
    .statistics-same { color: #587d68; }

    .statistics-comparison-detail {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
        color: #888;
        font-size: 12px;
    }

    .statistics-category {
        margin-bottom: 17px;
    }

    .statistics-category-info {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
        font-size: 14px;
    }

    .statistics-category-name { font-weight: 600; }

    .statistics-bar-background,
    .budget-progress-background {
        width: 100%;
        height: 12px;
        overflow: hidden;
        border-radius: 20px;
        background: #edf0ed;
    }

    .statistics-bar,
    .budget-progress {
        height: 100%;
        border-radius: 20px;
        background: linear-gradient(90deg,#9bc8a8,#6fa984);
        transition: width .3s ease;
    }

    .statistics-percentage {
        margin-top: 6px;
        text-align: right;
        color: #888;
        font-size: 12px;
    }

    .statistics-highlight {
        border-left: 4px solid #82bd91;
    }

    .statistics-highlight-content {
        margin-bottom: 8px;
        font-size: 17px;
        font-weight: 600;
        overflow-wrap: anywhere;
    }

    .statistics-highlight-amount {
        color: #df6268;
        font-size: 21px;
        font-weight: 700;
    }

    .statistics-highlight-sub {
        margin-top: 7px;
        color: #888;
        font-size: 12px;
    }

    .statistics-empty,
    .budget-empty {
        padding: 23px 12px;
        text-align: center;
        color: #999;
        font-size: 14px;
        background: #f7f9f7;
        border-radius: 12px;
    }

    .budget-input-area {
        display: flex;
        gap: 10px;
        margin: 18px 0;
    }

    .budget-input {
        flex: 1;
        min-width: 0;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 9px;
        font-size: 15px;
    }

    .budget-save-button,
    .budget-delete-button {
        padding: 11px 16px;
        border: none;
        border-radius: 9px;
        cursor: pointer;
        font-weight: bold;
    }

    .budget-save-button {
        background: #719e80;
        color: white;
    }

    .budget-delete-button {
        background: #f1eeee;
        color: #777;
    }

    .budget-info {
        display: grid;
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 12px;
        margin: 18px 0;
    }

    .budget-info-card {
        padding: 16px;
        background: #f5f8f6;
        border-radius: 12px;
    }

    .budget-info-card span {
        display: block;
        margin-bottom: 8px;
        color: #888;
        font-size: 13px;
    }

    .budget-info-card strong {
        font-size: 18px;
        overflow-wrap: anywhere;
    }

    .budget-progress { width: 0%; }
    .budget-progress.over { background: #df6268; }

    .budget-progress-label {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin: 12px 0 8px;
        font-size: 13px;
        color: #777;
    }

    .budget-warning,
    .budget-success {
        margin-top: 13px;
        padding: 13px;
        border-radius: 10px;
        font-size: 14px;
    }

    .budget-warning {
        background: #fff1f0;
        color: #d65c62;
    }

    .budget-success {
        background: #eef7f0;
        color: #39865b;
    }

    .transaction-buttons {
        display: flex;
        gap: 6px;
    }

    .edit-button,
    .delete-button {
        padding: 6px 10px;
        border: none;
        border-radius: 7px;
        cursor: pointer;
        font-size: 12px;
    }

    .edit-button {
        background: #eaf3ed;
        color: #587d68;
    }

    .delete-button {
        background: #fff0f0;
        color: #d65c62;
    }

    .edit-modal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 15px;
        background: rgba(0,0,0,.45);
    }

    .edit-modal-content {
        width: 100%;
        max-width: 430px;
        max-height: 90vh;
        overflow-y: auto;
        padding: 25px;
        background: white;
        border-radius: 17px;
        box-shadow: 0 8px 30px rgba(0,0,0,.15);
    }

    .edit-modal-content h3 {
        margin: 0 0 20px;
        color: #587d68;
    }

    .edit-form-group {
        display: flex;
        flex-direction: column;
        gap: 7px;
        margin-bottom: 14px;
    }

    .edit-form-group label {
        font-size: 13px;
        color: #666;
        font-weight: bold;
    }

    .edit-form-group input,
    .edit-form-group select {
        width: 100%;
        box-sizing: border-box;
        padding: 11px;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 14px;
    }

    .edit-modal-buttons {
        display: flex;
        gap: 10px;
        margin-top: 20px;
    }

    .edit-modal-buttons button {
        flex: 1;
        padding: 12px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
    }

    .edit-save-button {
        background: #719e80;
        color: white;
    }

    .edit-cancel-button {
        background: #eee;
        color: #555;
    }

    @media(max-width:480px) {
        .statistics-cards,
        .budget-info {
            grid-template-columns: 1fr;
        }

        .statistics-card strong { font-size: 19px; }
        .budget-input-area { flex-wrap: wrap; }
        .budget-save-button { white-space: nowrap; }
        .edit-modal-content { padding: 19px; }
    }
`;

document.head.appendChild(extraStyle);


// =========================================
// 4. 가족 계정 및 기본 데이터
// =========================================

const accounts = {
    papa: { password: "papa123", name: "아빠" },
    mama: { password: "mama123", name: "엄마" },
    son: { password: "son123", name: "아들" },
    daughter: { password: "daughter123", name: "딸" }
};

let currentUser = null;
let selectedDate = null;
let transactions = [];
let calendarDate = new Date();
let editingTransactionId = null;

const incomeCategories = [
    { value: "월급", emoji: "💰" },
    { value: "용돈", emoji: "🧧" },
    { value: "비상금", emoji: "🐷" },
    { value: "기타", emoji: "📌" }
];

const expenseCategories = [
    { value: "교통비", emoji: "🚗" },
    { value: "식비", emoji: "🍚" },
    { value: "쇼핑", emoji: "🛍️" },
    { value: "비상금", emoji: "🐷" },
    { value: "기타", emoji: "📌" }
];

const categoryEmojis = {
    "월급": "💰",
    "용돈": "🧧",
    "교통비": "🚗",
    "식비": "🍚",
    "쇼핑": "🛍️",
    "비상금": "🐷",
    "기타": "📌"
};


// =========================================
// 5. 저장 및 불러오기
// =========================================

function getStorageKey() {
    return `transactions_${currentUser}`;
}

function getBudgetStorageKey(year, month) {
    return `monthlyBudget_${currentUser}_${year}-${String(month).padStart(2, "0")}`;
}

function loadTransactions() {
    if (!currentUser) {
        transactions = [];
        return;
    }

    try {
        const saved = localStorage.getItem(getStorageKey());

        if (saved) {
            const parsed = JSON.parse(saved);
            transactions = Array.isArray(parsed) ? parsed : [];
            return;
        }

        const oldTransactions = localStorage.getItem("transactions");

        if (currentUser === "papa" && oldTransactions) {
            const parsedOld = JSON.parse(oldTransactions);

            if (Array.isArray(parsedOld)) {
                transactions = parsedOld;
                saveTransactions();
                return;
            }
        }

        transactions = [];
    } catch (error) {
        console.error("내역 불러오기 실패:", error);
        transactions = [];
        alert("저장된 가계부 내역을 불러오지 못했습니다.");
    }
}

function saveTransactions() {
    if (!currentUser) return;

    try {
        localStorage.setItem(
            getStorageKey(),
            JSON.stringify(transactions)
        );
    } catch (error) {
        console.error("내역 저장 실패:", error);
        alert("가계부를 저장하지 못했습니다.");
    }
}

function loadMonthlyBudget(year, month) {
    if (!currentUser) return 0;

    const saved = localStorage.getItem(
        getBudgetStorageKey(year, month)
    );

    return saved ? Number(saved) : 0;
}

function saveMonthlyBudget(year, month, amount) {
    if (!currentUser) return false;

    try {
        localStorage.setItem(
            getBudgetStorageKey(year, month),
            String(amount)
        );
        return true;
    } catch (error) {
        console.error("예산 저장 실패:", error);
        alert("예산을 저장하지 못했습니다.");
        return false;
    }
}


// =========================================
// 6. 공통 함수
// =========================================

function formatMoney(amount) {
    return Number(amount).toLocaleString("ko-KR") + "원";
}

function getTodayString() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function setToday() {
    dateInput.value = getTodayString();
}

function formatDate(dateString) {
    const parts = dateString.split("-");

    if (parts.length !== 3) return dateString;

    return `${parts[0]}년 ${Number(parts[1])}월 ${Number(parts[2])}일`;
}

function calculateTotals(items) {
    let income = 0;
    let expense = 0;

    items.forEach(item => {
        if (item.type === "income") {
            income += Number(item.amount);
        } else if (item.type === "expense") {
            expense += Number(item.amount);
        }
    });

    return {
        income,
        expense,
        balance: income - expense
    };
}

function createStatisticsElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

function getDayTransactions(date) {
    return transactions.filter(item => item.date === date);
}


// =========================================
// 7. 로그인 및 로그아웃
// =========================================

function login() {
    const id = loginIdInput.value.trim();
    const password = loginPasswordInput.value;

    if (!id || !password) {
        alert("아이디와 비밀번호를 입력해주세요.");
        return;
    }

    const account = accounts[id];

    if (!account || account.password !== password) {
        alert("아이디 또는 비밀번호가 올바르지 않습니다.");
        loginPasswordInput.value = "";
        loginPasswordInput.focus();
        return;
    }

    currentUser = id;

    loadTransactions();

    loginSection.style.display = "none";
    appContent.style.display = "block";

    currentUserText.textContent = `${account.name}님 환영합니다!`;

    selectedDate = null;
    calendarDate = new Date();

    setToday();
    updateCategories();
    renderCalendar();
    hideDailyDetail();

    loginIdInput.value = "";
    loginPasswordInput.value = "";
}

function logout() {
    closeEditModal();

    currentUser = null;
    transactions = [];
    fixedItems = [];
    selectedDate = null;

    appContent.style.display = "none";
    loginSection.style.display = "block";

    loginIdInput.value = "";
    loginPasswordInput.value = "";
    loginIdInput.focus();
}

loginButton.addEventListener("click", login);
logoutButton.addEventListener("click", logout);

loginPasswordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") login();
});


// =========================================
// 8. 카테고리 변경
// =========================================

function updateCategories() {
    const type = typeInput.value;

    categoryInput.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "카테고리를 선택해주세요";

    categoryInput.appendChild(defaultOption);

    let categories = [];

    if (type === "income") {
        categories = incomeCategories;
    } else if (type === "expense") {
        categories = expenseCategories;
    }

    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category.value;
        option.textContent = `${category.emoji} ${category.value}`;

        categoryInput.appendChild(option);
    });

    detailGroup.style.display = "none";
    detailInput.value = "";
}

typeInput.addEventListener("change", updateCategories);

categoryInput.addEventListener("change", function() {
    if (categoryInput.value === "기타") {
        detailGroup.style.display = "flex";
    } else {
        detailGroup.style.display = "none";
        detailInput.value = "";
    }
});


// =========================================
// 9. 내역 추가
// =========================================

function addTransaction() {
    const date = dateInput.value;
    const type = typeInput.value;
    const category = categoryInput.value;
    const content = contentInput.value.trim();
    const amountValue = amountInput.value;
    const detail = detailInput.value.trim();

    if (
        !date ||
        !type ||
        !category ||
        !content ||
        !amountValue ||
        (category === "기타" && !detail)
    ) {
        alert("모든 항목을 입력해주세요.");
        return;
    }

    const amount = Number(amountValue);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        alert("1원 이상의 금액을 입력해주세요.");
        amountInput.focus();
        return;
    }

    const transaction = {
        id: Date.now() + Math.random(),
        date,
        type,
        category,
        content,
        detail: category === "기타" ? detail : "",
        amount
    };

    transactions.push(transaction);
    saveTransactions();

    selectedDate = date;

    const parts = date.split("-");
    calendarDate = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        1
    );

    renderCalendar();
    showDailyDetail(date);

    contentInput.value = "";
    amountInput.value = "";
    contentInput.focus();
}

addButton.addEventListener("click", addTransaction);


// =========================================
// 10. 내역 수정 창 만들기
// =========================================

const editModal = document.createElement("div");
editModal.className = "edit-modal";
editModal.id = "edit-modal";

editModal.innerHTML = `
    <div class="edit-modal-content">
        <h3>✏️ 가계부 내역 수정</h3>

        <div class="edit-form-group">
            <label for="edit-date">날짜</label>
            <input type="date" id="edit-date">
        </div>

        <div class="edit-form-group">
            <label for="edit-type">구분</label>
            <select id="edit-type">
                <option value="income">수입</option>
                <option value="expense">지출</option>
            </select>
        </div>

        <div class="edit-form-group">
            <label for="edit-category">카테고리</label>
            <select id="edit-category"></select>
        </div>

        <div class="edit-form-group" id="edit-detail-group" style="display:none;">
            <label for="edit-detail">기타 상세 내용</label>
            <input type="text" id="edit-detail" placeholder="상세 내용을 입력해주세요">
        </div>

        <div class="edit-form-group">
            <label for="edit-content">내용</label>
            <input type="text" id="edit-content" placeholder="내용을 입력해주세요">
        </div>

        <div class="edit-form-group">
            <label for="edit-amount">금액</label>
            <input type="number" id="edit-amount" min="1" placeholder="금액을 입력해주세요">
        </div>

        <div class="edit-modal-buttons">
            <button type="button" class="edit-cancel-button" id="edit-cancel-button">취소</button>
            <button type="button" class="edit-save-button" id="edit-save-button">수정 완료</button>
        </div>
    </div>
`;

document.body.appendChild(editModal);

const editDateInput = document.getElementById("edit-date");
const editTypeInput = document.getElementById("edit-type");
const editCategoryInput = document.getElementById("edit-category");
const editDetailInput = document.getElementById("edit-detail");
const editDetailGroup = document.getElementById("edit-detail-group");
const editContentInput = document.getElementById("edit-content");
const editAmountInput = document.getElementById("edit-amount");

const editSaveButton = document.getElementById("edit-save-button");
const editCancelButton = document.getElementById("edit-cancel-button");

function updateEditCategories(selectedCategory = "") {
    const type = editTypeInput.value;

    editCategoryInput.innerHTML = "";

    const categories = type === "income"
        ? incomeCategories
        : expenseCategories;

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "카테고리를 선택해주세요";

    editCategoryInput.appendChild(defaultOption);

    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category.value;
        option.textContent = `${category.emoji} ${category.value}`;

        editCategoryInput.appendChild(option);
    });

    if (categories.some(item => item.value === selectedCategory)) {
        editCategoryInput.value = selectedCategory;
    }

    updateEditDetailGroup();
}

function updateEditDetailGroup() {
    if (editCategoryInput.value === "기타") {
        editDetailGroup.style.display = "flex";
    } else {
        editDetailGroup.style.display = "none";
        editDetailInput.value = "";
    }
}

editTypeInput.addEventListener("change", function() {
    updateEditCategories();
});

editCategoryInput.addEventListener("change", updateEditDetailGroup);

function openEditModal(id) {
    const transaction = transactions.find(item => item.id === id);

    if (!transaction) {
        alert("수정할 내역을 찾을 수 없습니다.");
        return;
    }

    editingTransactionId = id;

    editDateInput.value = transaction.date;
    editTypeInput.value = transaction.type;

    updateEditCategories(transaction.category);

    editContentInput.value = transaction.content;
    editAmountInput.value = transaction.amount;
    editDetailInput.value = transaction.detail || "";

    updateEditDetailGroup();

    editModal.style.display = "flex";
}

function closeEditModal() {
    editModal.style.display = "none";
    editingTransactionId = null;
}

editCancelButton.addEventListener("click", closeEditModal);

editModal.addEventListener("click", function(event) {
    if (event.target === editModal) {
        closeEditModal();
    }
});

function saveEditedTransaction() {
    if (editingTransactionId === null) return;

    const date = editDateInput.value;
    const type = editTypeInput.value;
    const category = editCategoryInput.value;
    const content = editContentInput.value.trim();
    const amountValue = editAmountInput.value;
    const detail = editDetailInput.value.trim();

    if (
        !date ||
        !type ||
        !category ||
        !content ||
        !amountValue ||
        (category === "기타" && !detail)
    ) {
        alert("모든 항목을 입력해주세요.");
        return;
    }

    const amount = Number(amountValue);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        alert("1원 이상의 금액을 입력해주세요.");
        editAmountInput.focus();
        return;
    }

    const transactionIndex = transactions.findIndex(
        item => item.id === editingTransactionId
    );

    if (transactionIndex === -1) {
        alert("수정할 내역을 찾을 수 없습니다.");
        closeEditModal();
        return;
    }

    const originalTransaction = transactions[transactionIndex];

    const updatedTransaction = {
        ...originalTransaction,
        date,
        type,
        category,
        content,
        detail: category === "기타" ? detail : "",
        amount
    };

    transactions[transactionIndex] = updatedTransaction;

    if (updatedTransaction.isFixed) {
        syncFixedItemFromTransaction(updatedTransaction);
    }

    saveTransactions();

    selectedDate = date;

    const parts = date.split("-");

    calendarDate = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        1
    );

    closeEditModal();

    refreshAccountScreens(date);

    alert("내역이 수정되었습니다.");
}

editSaveButton.addEventListener("click", saveEditedTransaction);


// =========================================
// 11. 내역 삭제
// =========================================

function deleteTransaction(id) {
    const transaction = transactions.find(item => item.id === id);

    if (!transaction) {
        alert("삭제할 내역을 찾을 수 없습니다.");
        return;
    }

    const isFixed = transaction.isFixed === true;

    const message = isFixed
        ? "이 고정 내역을 삭제할까요?\n고정수입·고정지출 목록에서도 삭제되며, 현재 달부터 이후 자동 생성 내역도 삭제됩니다.\n과거 내역은 유지됩니다."
        : "이 내역을 삭제할까요?";

    const confirmed = confirm(message);

    if (!confirmed) return;

    const previousDate = selectedDate;

    if (isFixed) {
        deleteFixedItemFromTransaction(transaction);
    } else {
        transactions = transactions.filter(item => item.id !== id);
        saveTransactions();
    }

    const remaining = previousDate
        ? getDayTransactions(previousDate)
        : [];

    if (remaining.length > 0) {
        refreshAccountScreens(previousDate);
    } else {
        selectedDate = null;
        refreshAccountScreens(null);
    }

    alert("내역이 삭제되었습니다.");
}


	// =========================================
	// 12. 달력 만들기

	// =========================================
	// 날짜별 / 월간 전체 내역 일괄 삭제
	// =========================================

		function createBulkDeleteButton(targetTransactions, scopeText, refreshDate) {
		const button = document.createElement("button");

			button.type = "button";
			button.textContent = "🗑️ 전체 삭제";

			button.style.display = "block";
			button.style.width = "100%";
			button.style.margin = "20px 0";
			button.style.padding = "13px";
			button.style.border = "none";
			button.style.borderRadius = "9px";
			button.style.background = "#d93025";
			button.style.color = "white";
			button.style.fontSize = "14px";
			button.style.fontWeight = "bold";
			button.style.cursor = "pointer";

			button.addEventListener("click", function() {
        if (targetTransactions.length === 0) {
            alert("삭제할 내역이 없습니다.");
            return;
			}

        const confirmed = confirm(
            `${scopeText} 내역 ${targetTransactions.length}건을 모두 삭제할까요?\n\n` +
            "고정 내역이 포함되어 있다면 해당 고정 항목과 이후 자동 생성 내역도 삭제됩니다.\n" +
            "삭제한 내역은 복구할 수 없습니다."
        );

        if (!confirmed) return;

        // 고정 내역은 고정 항목과 이후 자동 생성 내역까지 삭제
        const fixedIds = [
            ...new Set(
                targetTransactions
                    .filter(item => item.isFixed === true)
                    .map(item => item.fixedItemId)
            )
        ];

        fixedIds.forEach(fixedId => {
            const fixedTransaction = targetTransactions.find(
                item => item.isFixed === true &&
                    item.fixedItemId === fixedId
            );

            if (fixedTransaction) {
                deleteFixedItemFromTransaction(fixedTransaction);
            }
        });

        // 일반 내역 삭제
        const normalIds = new Set(
            targetTransactions
                .filter(item => item.isFixed !== true)
                .map(item => item.id)
        );

        transactions = transactions.filter(
            item => !normalIds.has(item.id)
        );

        saveTransactions();

        // 화면 갱신
        refreshAccountScreens(refreshDate);

        alert(`${scopeText} 내역이 모두 삭제되었습니다.`);
    });

    return button;
}

// =========================================

function renderCalendar() {
    dailyCardsArea.innerHTML = "";

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const calendarHeader = document.createElement("div");
    calendarHeader.className = "calendar-header";

    calendarHeader.innerHTML = `
        <button type="button" class="calendar-nav" id="prev-month">◀</button>
        <h3>${year}년 ${month + 1}월</h3>
        <button type="button" class="calendar-nav" id="next-month">▶</button>
    `;

    dailyCardsArea.appendChild(calendarHeader);

    document.getElementById("prev-month").addEventListener("click", function() {
        calendarDate = new Date(year, month - 1, 1);
        selectedDate = null;
        hideDailyDetail();
        renderCalendar();
    });

    document.getElementById("next-month").addEventListener("click", function() {
        calendarDate = new Date(year, month + 1, 1);
        selectedDate = null;
        hideDailyDetail();
        renderCalendar();
    });

    const calendar = document.createElement("div");
    calendar.className = "calendar-grid";

    const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

    weekdays.forEach(day => {
        const weekday = document.createElement("div");
        weekday.className = "calendar-weekday";
        weekday.textContent = day;
        calendar.appendChild(weekday);
    });

    for (let i = 0; i < firstDay; i++) {
        const blank = document.createElement("div");
        blank.className = "calendar-day blank";
        calendar.appendChild(blank);
    }

    for (let day = 1; day <= lastDate; day++) {
        const dateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const dayTransactions = getDayTransactions(dateString);
        const totals = calculateTotals(dayTransactions);

        const dayButton = document.createElement("button");
        dayButton.type = "button";
        dayButton.className = "calendar-day";

        if (dateString === getTodayString()) {
            dayButton.classList.add("today");
        }

        if (dateString === selectedDate) {
            dayButton.classList.add("selected");
        }

        let amountHTML = "";

        if (dayTransactions.length > 0) {
            amountHTML = `
                <span class="calendar-income">+${totals.income.toLocaleString("ko-KR")}</span>
                <span class="calendar-expense">-${totals.expense.toLocaleString("ko-KR")}</span>
            `;
        }

        dayButton.innerHTML = `
            <span class="calendar-day-number">${day}</span>
            <span class="calendar-amounts">${amountHTML}</span>
        `;

        dayButton.addEventListener("click", function() {
            showDailyDetail(dateString);
        });

        calendar.appendChild(dayButton);
    }

    const totalCells = firstDay + lastDate;
    const remainingCells = (7 - totalCells % 7) % 7;

    for (let i = 0; i < remainingCells; i++) {
        const blank = document.createElement("div");
        blank.className = "calendar-day blank";
        calendar.appendChild(blank);
    }

    dailyCardsArea.appendChild(calendar);

    renderOverallTotals();
}


// =========================================
// 13. 선택한 날짜의 상세 내역
// =========================================

function showDailyDetail(date) {
    selectedDate = date;

    const dayTransactions = getDayTransactions(date)
        .sort((a, b) => Number(b.id) - Number(a.id));

    const totals = calculateTotals(dayTransactions);

    detailDateTitle.textContent = `${formatDate(date)} 상세 내역`;

    detailSummary.innerHTML = `
        <div class="summary-box">
            <span>수입 합계</span>
            <strong class="income">${formatMoney(totals.income)}</strong>
        </div>

        <div class="summary-box">
            <span>지출 합계</span>
            <strong class="expense">${formatMoney(totals.expense)}</strong>
        </div>

        <div class="summary-box">
            <span>남은 금액</span>
            <strong>${formatMoney(totals.balance)}</strong>
        </div>
    `;

    detailTransactions.innerHTML = "";

    if (dayTransactions.length === 0) {
        detailTransactions.innerHTML = `
            <div class="empty-message">
                이 날짜에는 내역이 없어요.
            </div>
        `;
    } else {
        dayTransactions.forEach(transaction => {
            const item = createTransactionCard(transaction);
            detailTransactions.appendChild(item);
        });
    }

    // 날짜별 전체 삭제 버튼
    const deleteAllButton = createBulkDeleteButton(
        dayTransactions,
        `${formatDate(date)} 날짜의`,
        date
    );

    detailTransactions.appendChild(deleteAllButton);

    dailyDetail.style.display = "block";

    renderCalendar();

    dailyDetail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function hideDailyDetail() {
    dailyDetail.style.display = "none";
    detailTransactions.innerHTML = "";
    detailSummary.innerHTML = "";
}

closeDetailButton.addEventListener("click", hideDailyDetail);


// =========================================
// 14. 거래 내역 카드 공통 만들기
// =========================================

function createTransactionCard(transaction) {
    const item = document.createElement("div");
    item.className = "transaction-item";

    const emoji = categoryEmojis[transaction.category] || "📌";
    const typeText = transaction.type === "income" ? "수입" : "지출";
    const amountClass = transaction.type === "income" ? "income" : "expense";
    const sign = transaction.type === "income" ? "+" : "-";

    const detailText = transaction.detail
        ? ` · ${transaction.detail}`
        : "";

    const info = document.createElement("div");
    info.className = "transaction-info";

    const content = document.createElement("div");
    content.className = "transaction-content";
    content.textContent = transaction.content;

    const meta = document.createElement("div");
    meta.className = "transaction-meta";
    meta.textContent =
        `${typeText} · ${emoji} ${transaction.category}${detailText}`;

    if (transaction.isFixed) {
        const badge = document.createElement("span");
        badge.className = "fixed-badge";
        badge.textContent = "🔁 고정";
        meta.appendChild(badge);
    }

    info.appendChild(content);
    info.appendChild(meta);

    const right = document.createElement("div");
    right.className = "transaction-right";

    const amount = document.createElement("div");
    amount.className = `transaction-amount ${amountClass}`;
    amount.textContent = `${sign}${formatMoney(transaction.amount)}`;

    const buttons = document.createElement("div");
    buttons.className = "transaction-buttons";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = "수정";

    editButton.addEventListener("click", function() {
        openEditModal(transaction.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "삭제";

    deleteButton.addEventListener("click", function() {
        deleteTransaction(transaction.id);
    });

    buttons.appendChild(editButton);
    buttons.appendChild(deleteButton);

    right.appendChild(amount);
    right.appendChild(buttons);

    item.appendChild(info);
    item.appendChild(right);

    return item;
}


// =========================================
// 15. 월별 합계
// =========================================

function renderOverallTotals() {
    if (!currentUser) return;

    const year = calendarDate.getFullYear();
    const monthIndex = calendarDate.getMonth();
    const month = String(monthIndex + 1).padStart(2, "0");
    const monthKey = `${year}-${month}`;

    ensureFixedTransactionsForMonth(year, monthIndex);

    const monthlyTransactions = transactions.filter(item => {
        return item.date &&
            item.date.substring(0, 7) === monthKey;
    });

    const totals = calculateTotals(monthlyTransactions);

    overallTotalsArea.innerHTML = `
        <h3 class="daily-total-title">
            ${year}년 ${Number(month)}월 누적 합계
        </h3>

        <div class="daily-total-items">
            <div class="summary-box">
                <span>이번 달 수입</span>
                <strong class="income">${formatMoney(totals.income)}</strong>
            </div>

            <div class="summary-box">
                <span>이번 달 지출</span>
                <strong class="expense">${formatMoney(totals.expense)}</strong>
            </div>

            <div class="summary-box">
                <span>이번 달 남은 금액</span>
                <strong>${formatMoney(totals.balance)}</strong>
            </div>
        </div>
    `;

    renderMonthlyBudget(monthlyTransactions, year, monthIndex);
    renderExpenseStatistics(monthlyTransactions, year, monthIndex);
}


// =========================================
// 16. 월별 예산 설정
// =========================================

function renderMonthlyBudget(monthlyTransactions, year, monthIndex) {
    monthlyBudgetArea.innerHTML = "";

    const month = monthIndex + 1;
    const budget = loadMonthlyBudget(year, month);

    const totals = calculateTotals(monthlyTransactions);
    const expense = totals.expense;

    const title = createStatisticsElement(
        "h3",
        "budget-title",
        `🎯 ${year}년 ${month}월 예산 관리`
    );

    const description = createStatisticsElement(
        "p",
        "statistics-description",
        "이번 달 사용할 예산을 설정하고 소비 현황을 확인해 보세요."
    );

    monthlyBudgetArea.appendChild(title);
    monthlyBudgetArea.appendChild(description);

    const inputArea = createStatisticsElement("div", "budget-input-area");

    const input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.placeholder = "이번 달 예산을 입력해주세요.";
    input.className = "budget-input";
    input.id = "monthly-budget-input";
    input.value = budget > 0 ? budget : "";

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "budget-save-button";
    saveButton.textContent = "예산 저장";

    inputArea.appendChild(input);
    inputArea.appendChild(saveButton);

    monthlyBudgetArea.appendChild(inputArea);

    saveButton.addEventListener("click", function() {
        const amount = Number(input.value);

        if (!Number.isSafeInteger(amount) || amount <= 0) {
            alert("1원 이상의 예산을 입력해주세요.");
            input.focus();
            return;
        }

        if (saveMonthlyBudget(year, month, amount)) {
            alert(`${month}월 예산이 저장되었습니다.`);
            renderOverallTotals();
        }
    });

    if (budget <= 0) {
        const empty = createStatisticsElement(
            "div",
            "budget-empty",
            "아직 이번 달 예산이 설정되지 않았어요. 예산을 입력해 주세요."
        );

        monthlyBudgetArea.appendChild(empty);
        return;
    }

    const remaining = budget - expense;
    const percentage = (expense / budget) * 100;
    const progressPercentage = Math.min(percentage, 100);

    const info = createStatisticsElement("div", "budget-info");

    const budgetCard = createStatisticsElement("div", "budget-info-card");
    budgetCard.appendChild(createStatisticsElement("span", "", "이번 달 설정 예산"));
    budgetCard.appendChild(createStatisticsElement("strong", "", formatMoney(budget)));

    const expenseCard = createStatisticsElement("div", "budget-info-card");
    expenseCard.appendChild(createStatisticsElement("span", "", "현재까지 지출"));
    expenseCard.appendChild(createStatisticsElement("strong", "statistics-expense", formatMoney(expense)));

    const remainingCard = createStatisticsElement("div", "budget-info-card");
    remainingCard.appendChild(createStatisticsElement("span", "", remaining >= 0 ? "남은 예산" : "초과 금액"));
    remainingCard.appendChild(
        createStatisticsElement(
            "strong",
            remaining >= 0 ? "statistics-income" : "statistics-expense",
            formatMoney(Math.abs(remaining))
        )
    );

    const percentageCard = createStatisticsElement("div", "budget-info-card");
    percentageCard.appendChild(createStatisticsElement("span", "", "예산 사용률"));
    percentageCard.appendChild(createStatisticsElement("strong", "", `${percentage.toFixed(1)}%`));

    info.appendChild(budgetCard);
    info.appendChild(expenseCard);
    info.appendChild(remainingCard);
    info.appendChild(percentageCard);

    monthlyBudgetArea.appendChild(info);

    const progressLabel = createStatisticsElement("div", "budget-progress-label");

    progressLabel.appendChild(createStatisticsElement("span", "", "예산 사용 현황"));
    progressLabel.appendChild(createStatisticsElement("strong", "", `${percentage.toFixed(1)}%`));

    const progressBackground = createStatisticsElement("div", "budget-progress-background");
    const progress = createStatisticsElement("div", "budget-progress");

    progress.style.width = `${progressPercentage}%`;

    if (percentage >= 100) {
        progress.classList.add("over");
    }

    progressBackground.appendChild(progress);

    monthlyBudgetArea.appendChild(progressLabel);
    monthlyBudgetArea.appendChild(progressBackground);

    if (expense > budget) {
        const warning = createStatisticsElement(
            "div",
            "budget-warning",
            `⚠️ 설정한 예산을 ${formatMoney(expense - budget)} 초과했어요. 지출을 확인해 보세요!`
        );

        monthlyBudgetArea.appendChild(warning);
    } else {
        const success = createStatisticsElement(
            "div",
            "budget-success",
            `👍 예산 범위 안에서 사용 중이에요. ${formatMoney(remaining)}이 남았습니다.`
        );

        monthlyBudgetArea.appendChild(success);
    }

    const deleteButton = createStatisticsElement(
        "button",
        "budget-delete-button",
        "이번 달 예산 삭제"
    );

    deleteButton.type = "button";
    deleteButton.style.marginTop = "15px";

    deleteButton.addEventListener("click", function() {
        const confirmed = confirm("이번 달 예산 설정을 삭제할까요?");

        if (!confirmed) return;

        localStorage.removeItem(getBudgetStorageKey(year, month));

        renderOverallTotals();
        alert("이번 달 예산이 삭제되었습니다.");
    });

    monthlyBudgetArea.appendChild(deleteButton);
}


// =========================================
// 17. 월별 지출 통계
// =========================================

function renderExpenseStatistics(monthlyTransactions, year, monthIndex) {
    expenseStatisticsArea.innerHTML = "";

    const expenseTransactions = monthlyTransactions.filter(item => item.type === "expense");
    const incomeTransactions = monthlyTransactions.filter(item => item.type === "income");

    const totalExpense = expenseTransactions.reduce((sum, item) => {
        return sum + Number(item.amount);
    }, 0);

    const totalIncome = incomeTransactions.reduce((sum, item) => {
        return sum + Number(item.amount);
    }, 0);

    expenseStatisticsArea.appendChild(
        createStatisticsElement(
            "h3",
            "statistics-title",
            `${year}년 ${monthIndex + 1}월 지출 통계`
        )
    );

    expenseStatisticsArea.appendChild(
        createStatisticsElement(
            "p",
            "statistics-description",
            "이번 달 소비 현황을 한눈에 확인해 보세요."
        )
    );

    const cards = createStatisticsElement("div", "statistics-cards");

    const incomeCard = createStatisticsElement("div", "statistics-card income-card");

    incomeCard.appendChild(createStatisticsElement("span", "", "이번 달 총수입"));
    incomeCard.appendChild(createStatisticsElement("strong", "statistics-income", formatMoney(totalIncome)));
    incomeCard.appendChild(createStatisticsElement("div", "statistics-count", `수입 ${incomeTransactions.length}건`));

    const expenseCard = createStatisticsElement("div", "statistics-card expense-card");

    expenseCard.appendChild(createStatisticsElement("span", "", "이번 달 총지출"));
    expenseCard.appendChild(createStatisticsElement("strong", "statistics-expense", formatMoney(totalExpense)));
    expenseCard.appendChild(createStatisticsElement("div", "statistics-count", `지출 ${expenseTransactions.length}건`));

    cards.appendChild(incomeCard);
    cards.appendChild(expenseCard);

    expenseStatisticsArea.appendChild(cards);

    renderExpenseComparison(totalExpense, year, monthIndex);

    if (expenseTransactions.length === 0) {
        const empty = createStatisticsElement(
            "div",
            "statistics-empty",
            "이번 달에는 아직 지출 내역이 없어요."
        );

        empty.style.marginTop = "20px";
        expenseStatisticsArea.appendChild(empty);
        return;
    }

    const categoryTotals = {};

    expenseTransactions.forEach(item => {
        const category = item.category || "기타";

        if (!categoryTotals[category]) {
            categoryTotals[category] = 0;
        }

        categoryTotals[category] += Number(item.amount);
    });

    const sortedCategories = Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1]);

    expenseStatisticsArea.appendChild(
        createStatisticsElement("h4", "statistics-subtitle", "📊 카테고리별 지출 비율")
    );

    sortedCategories.forEach(([category, amount]) => {
        const percentage = (amount / totalExpense) * 100;

        const categoryBox = createStatisticsElement("div", "statistics-category");
        const info = createStatisticsElement("div", "statistics-category-info");

        info.appendChild(
            createStatisticsElement(
                "span",
                "statistics-category-name",
                `${categoryEmojis[category] || "📌"} ${category}`
            )
        );

        info.appendChild(createStatisticsElement("span", "", formatMoney(amount)));

        const barBackground = createStatisticsElement("div", "statistics-bar-background");
        const bar = createStatisticsElement("div", "statistics-bar");

        bar.style.width = `${percentage}%`;

        barBackground.appendChild(bar);

        categoryBox.appendChild(info);
        categoryBox.appendChild(barBackground);

        categoryBox.appendChild(
            createStatisticsElement(
                "div",
                "statistics-percentage",
                `${percentage.toFixed(1)}%`
            )
        );

        expenseStatisticsArea.appendChild(categoryBox);
    });

    const topCategory = sortedCategories[0];
    const topPercentage = (topCategory[1] / totalExpense) * 100;

    expenseStatisticsArea.appendChild(
        createStatisticsElement("h4", "statistics-subtitle", "🏆 가장 많이 지출한 카테고리")
    );

    const topBox = createStatisticsElement("div", "statistics-highlight");

    topBox.appendChild(createStatisticsElement("div", "statistics-highlight-label", "이번 달 소비 1위"));
    topBox.appendChild(createStatisticsElement("div", "statistics-highlight-content", `${categoryEmojis[topCategory[0]] || "📌"} ${topCategory[0]}`));
    topBox.appendChild(createStatisticsElement("div", "statistics-highlight-amount", formatMoney(topCategory[1])));
    topBox.appendChild(createStatisticsElement("div", "statistics-highlight-sub", `전체 지출의 ${topPercentage.toFixed(1)}%`));

    expenseStatisticsArea.appendChild(topBox);

    const largestExpense = expenseTransactions.reduce((largest, item) => {
        return Number(item.amount) > Number(largest.amount) ? item : largest;
    });

    expenseStatisticsArea.appendChild(
        createStatisticsElement("h4", "statistics-subtitle", "💸 가장 큰 지출 내역")
    );

    const largestBox = createStatisticsElement("div", "statistics-highlight");

    largestBox.appendChild(
        createStatisticsElement(
            "div",
            "statistics-highlight-label",
            `${categoryEmojis[largestExpense.category] || "📌"} ${largestExpense.category}`
        )
    );

    largestBox.appendChild(
        createStatisticsElement("div", "statistics-highlight-content", largestExpense.content)
    );

    largestBox.appendChild(
        createStatisticsElement("div", "statistics-highlight-amount", formatMoney(largestExpense.amount))
    );

    largestBox.appendChild(
        createStatisticsElement("div", "statistics-highlight-sub", formatDate(largestExpense.date))
    );

    expenseStatisticsArea.appendChild(largestBox);
}


// =========================================
// 18. 전월 대비 지출 비교
// =========================================

function renderExpenseComparison(currentExpense, year, monthIndex) {
    const previousMonthDate = new Date(year, monthIndex - 1, 1);

    const previousYear = previousMonthDate.getFullYear();
    const previousMonth = String(previousMonthDate.getMonth() + 1).padStart(2, "0");

    const previousMonthKey = `${previousYear}-${previousMonth}`;

    const previousTransactions = transactions.filter(item => {
        return item.date &&
            item.date.substring(0, 7) === previousMonthKey &&
            item.type === "expense";
    });

    const previousExpense = previousTransactions.reduce((sum, item) => {
        return sum + Number(item.amount);
    }, 0);

    const comparison = createStatisticsElement("div", "statistics-comparison");

    comparison.appendChild(
        createStatisticsElement("div", "statistics-comparison-title", "📈 지난달과 비교한 지출")
    );

    const main = createStatisticsElement("div", "statistics-comparison-main");

    if (previousExpense === 0 && currentExpense === 0) {
        main.classList.add("statistics-same");
        main.textContent = "비교할 지출 내역이 아직 없어요.";
    } else if (previousExpense === 0) {
        main.classList.add("statistics-increase");
        main.textContent = "지난달 지출 내역이 없어 증감률을 계산할 수 없어요.";
    } else {
        const difference = currentExpense - previousExpense;
        const percentage = Math.abs(difference / previousExpense * 100);

        if (difference > 0) {
            main.classList.add("statistics-increase");
            main.textContent = `▲ ${percentage.toFixed(1)}% 증가`;
        } else if (difference < 0) {
            main.classList.add("statistics-decrease");
            main.textContent = `▼ ${percentage.toFixed(1)}% 감소`;
        } else {
            main.classList.add("statistics-same");
            main.textContent = "지난달과 지출 금액이 같아요.";
        }
    }

    comparison.appendChild(main);

    const detail = createStatisticsElement("div", "statistics-comparison-detail");

    detail.appendChild(
        createStatisticsElement("span", "", `지난달: ${formatMoney(previousExpense)}`)
    );

    detail.appendChild(
        createStatisticsElement("span", "", `이번 달: ${formatMoney(currentExpense)}`)
    );

    comparison.appendChild(detail);

    expenseStatisticsArea.appendChild(comparison);
}


	// =========================================
	// 19. 고정수입 / 고정지출 관리 영역
	// =========================================

		const fixedManagementArea = document.createElement("section");
		fixedManagementArea.className = "fixed-management";
		expenseStatisticsArea.insertAdjacentElement("afterend", fixedManagementArea);


	// =========================================
	// 20. 월간 전체 상세 내역 영역
	// =========================================

		const monthlyDetailArea = document.createElement("section");
		monthlyDetailArea.className = "monthly-detail-area";
		fixedManagementArea.insertAdjacentElement("afterend", monthlyDetailArea);

	// 일별 상세 내역을 달력 바로 아래로 이동
		overallTotalsArea.insertAdjacentElement("beforebegin", dailyDetail);

	// =========================================
	// 21. 고정 항목 디자인
	// =========================================

		const fixedStyle = document.createElement("style");

fixedStyle.textContent = `
    .fixed-form {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        padding: 18px;
        background: #f5f8f6;
        border-radius: 13px;
    }

    .fixed-form-group {
        display: flex;
        flex-direction: column;
        gap: 7px;
    }

    .fixed-form-group label {
        color: #666;
        font-size: 13px;
        font-weight: bold;
    }

    .fixed-form-group input,
    .fixed-form-group select {
        width: 100%;
        box-sizing: border-box;
        padding: 11px;
        border: 1px solid #ddd;
        border-radius: 8px;
        background: white;
        font-size: 14px;
    }

    .fixed-submit-button,
    .fixed-cancel-button {
        grid-column: 1 / -1;
        padding: 13px;
        border: none;
        border-radius: 9px;
        cursor: pointer;
        font-weight: bold;
    }

    .fixed-submit-button {
        background: #719e80;
        color: white;
    }

    .fixed-cancel-button {
        background: #eee;
        color: #555;
    }

    .fixed-list-title {
        margin: 25px 0 13px;
        color: #587d68;
        font-size: 17px;
    }

    .fixed-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
        padding: 15px;
        border-radius: 12px;
        background: #f7f9f7;
    }

    .fixed-item-info { min-width: 0; }

    .fixed-item-name {
        margin-bottom: 6px;
        font-weight: bold;
        overflow-wrap: anywhere;
    }

    .fixed-item-meta {
        color: #888;
        font-size: 12px;
        line-height: 1.6;
    }

    .fixed-item-amount {
        margin-top: 5px;
        font-weight: bold;
    }

    .fixed-income { color: #398bce; }
    .fixed-expense { color: #df6268; }

    .fixed-item-buttons {
        display: flex;
        flex-shrink: 0;
        gap: 5px;
    }

    .fixed-item-buttons button {
        padding: 7px 10px;
        border: none;
        border-radius: 7px;
        cursor: pointer;
        font-size: 12px;
    }

    .fixed-edit-button {
        background: #eaf3ed;
        color: #587d68;
    }

    .fixed-delete-button {
        background: #fff0f0;
        color: #d65c62;
    }

    .fixed-empty {
        padding: 18px;
        border-radius: 10px;
        background: #f7f9f7;
        color: #999;
        text-align: center;
        font-size: 13px;
    }

    .fixed-badge {
        display: inline-block;
        margin-left: 5px;
        padding: 3px 6px;
        border-radius: 5px;
        background: #eaf3ed;
        color: #587d68;
        font-size: 10px;
    }

    @media(max-width:480px) {
        .fixed-form { grid-template-columns: 1fr; padding: 13px; }
        .fixed-submit-button,
        .fixed-cancel-button { grid-column: 1; }
        .fixed-item { align-items: flex-start; }
        .fixed-item-buttons { flex-direction: column; }
    }
`;

document.head.appendChild(fixedStyle);


// =========================================
// 22. 고정 항목 저장 공간
// =========================================

let fixedItems = [];
let editingFixedId = null;

function getFixedStorageKey() {
    return `fixedItems_${currentUser}`;
}

function getFixedHistoryKey() {
    return `fixedGenerated_${currentUser}`;
}

function loadFixedItems() {
    if (!currentUser) {
        fixedItems = [];
        return;
    }

    try {
        const saved = localStorage.getItem(getFixedStorageKey());
        const parsed = saved ? JSON.parse(saved) : [];

        fixedItems = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("고정 항목 불러오기 실패:", error);
        fixedItems = [];
        alert("고정 항목을 불러오지 못했습니다.");
    }
}

function saveFixedItems() {
    if (!currentUser) return false;

    try {
        localStorage.setItem(
            getFixedStorageKey(),
            JSON.stringify(fixedItems)
        );

        return true;
    } catch (error) {
        console.error("고정 항목 저장 실패:", error);
        alert("고정 항목을 저장하지 못했습니다.");
        return false;
    }
}

function loadFixedHistory() {
    try {
        const saved = localStorage.getItem(getFixedHistoryKey());
        const parsed = saved ? JSON.parse(saved) : [];

        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("고정 항목 생성 기록 불러오기 실패:", error);
        return [];
    }
}

function saveFixedHistory(history) {
    try {
        localStorage.setItem(
            getFixedHistoryKey(),
            JSON.stringify(history)
        );
    } catch (error) {
        console.error("고정 항목 생성 기록 저장 실패:", error);
        alert("고정 항목 생성 기록을 저장하지 못했습니다.");
    }
}


// =========================================
// 23. 고정 항목 화면 만들기
// =========================================

function renderFixedManagement() {
    fixedManagementArea.innerHTML = "";

    const title = document.createElement("h3");
    title.className = "fixed-title";
    title.textContent = "🔁 고정수입 · 고정지출 관리";

    const description = document.createElement("p");
    description.className = "fixed-description";
    description.textContent =
        "매월 반복되는 수입과 지출을 등록해 보세요. 해당 월을 열면 가계부에 자동으로 반영됩니다.";

    fixedManagementArea.appendChild(title);
    fixedManagementArea.appendChild(description);

    const form = document.createElement("div");
    form.className = "fixed-form";

    function createField(labelText, element) {
        const group = document.createElement("div");
        group.className = "fixed-form-group";

        const label = document.createElement("label");
        label.textContent = labelText;

        group.appendChild(label);
        group.appendChild(element);

        return group;
    }

    const typeSelect = document.createElement("select");
    typeSelect.id = "fixed-type";

    typeSelect.innerHTML = `
        <option value="income">고정수입</option>
        <option value="expense">고정지출</option>
    `;

    const categorySelect = document.createElement("select");
    categorySelect.id = "fixed-category";

    const contentInput = document.createElement("input");
    contentInput.type = "text";
    contentInput.id = "fixed-content";
    contentInput.placeholder = "예: 월급, 월세, 통신비";

    const amountInput = document.createElement("input");
    amountInput.type = "number";
    amountInput.id = "fixed-amount";
    amountInput.min = "1";
    amountInput.placeholder = "금액을 입력해주세요";

    const daySelect = document.createElement("select");
    daySelect.id = "fixed-day";

    for (let day = 1; day <= 31; day++) {
        const option = document.createElement("option");
        option.value = day;
        option.textContent = `매월 ${day}일`;
        daySelect.appendChild(option);
    }

    const submitButton = document.createElement("button");
    submitButton.type = "button";
    submitButton.className = "fixed-submit-button";
    submitButton.textContent = "고정 항목 등록";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "fixed-cancel-button";
    cancelButton.textContent = "수정 취소";
    cancelButton.style.display = "none";

    form.appendChild(createField("수입 / 지출", typeSelect));
    form.appendChild(createField("카테고리", categorySelect));
    form.appendChild(createField("항목 이름", contentInput));
    form.appendChild(createField("금액", amountInput));
    form.appendChild(createField("반복 날짜", daySelect));
    form.appendChild(submitButton);
    form.appendChild(cancelButton);

    fixedManagementArea.appendChild(form);

    function updateFixedCategories(selectedValue = "") {
        categorySelect.innerHTML = "";

        const categories = typeSelect.value === "income"
            ? incomeCategories
            : expenseCategories;

        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category.value;
            option.textContent = `${category.emoji} ${category.value}`;
            categorySelect.appendChild(option);
        });

        if (categories.some(item => item.value === selectedValue)) {
            categorySelect.value = selectedValue;
        }
    }

    typeSelect.addEventListener("change", function() {
        updateFixedCategories();
    });

    updateFixedCategories();

    function resetFixedForm() {
        editingFixedId = null;

        typeSelect.value = "income";
        updateFixedCategories();

        contentInput.value = "";
        amountInput.value = "";
        daySelect.value = "1";

        submitButton.textContent = "고정 항목 등록";
        cancelButton.style.display = "none";
    }

    resetFixedForm();

    cancelButton.addEventListener("click", resetFixedForm);

    submitButton.addEventListener("click", function() {
        const type = typeSelect.value;
        const category = categorySelect.value;
        const content = contentInput.value.trim();
        const amount = Number(amountInput.value);
        const day = Number(daySelect.value);

        if (!category || !content || !amountInput.value) {
            alert("모든 항목을 입력해주세요.");
            return;
        }

        if (!Number.isSafeInteger(amount) || amount <= 0) {
            alert("1원 이상의 금액을 입력해주세요.");
            amountInput.focus();
            return;
        }

        if (!Number.isInteger(day) || day < 1 || day > 31) {
            alert("반복 날짜를 확인해주세요.");
            return;
        }

        if (editingFixedId !== null) {
            const index = fixedItems.findIndex(item => item.id === editingFixedId);

            if (index === -1) {
                alert("수정할 고정 항목을 찾을 수 없습니다.");
                resetFixedForm();
                return;
            }

            const previousFixedItem = { ...fixedItems[index] };

            const updatedFixedItem = {
                ...previousFixedItem,
                type,
                category,
                content,
                amount,
                day
            };

            fixedItems[index] = updatedFixedItem;

            if (!saveFixedItems()) {
                fixedItems[index] = previousFixedItem;
                return;
            }

            const startYear = calendarDate.getFullYear();
            const startMonth = String(calendarDate.getMonth() + 1).padStart(2, "0");
            const startMonthKey = `${startYear}-${startMonth}`;

            transactions.forEach(transaction => {
                const transactionMonth = transaction.fixedMonth ||
                    (transaction.date ? transaction.date.substring(0, 7) : "");

                if (
                    transaction.fixedItemId === editingFixedId &&
                    transactionMonth >= startMonthKey
                ) {
                    const [year, month] = transactionMonth.split("-").map(Number);
                    const lastDay = new Date(year, month, 0).getDate();
                    const actualDay = Math.min(updatedFixedItem.day, lastDay);

                    transaction.fixedMonth = transactionMonth;
                    transaction.date =
                        `${transactionMonth}-${String(actualDay).padStart(2, "0")}`;

                    transaction.type = updatedFixedItem.type;
                    transaction.category = updatedFixedItem.category;
                    transaction.content = updatedFixedItem.content;
                    transaction.amount = updatedFixedItem.amount;
                    transaction.detail = "";
                }
            });

            saveTransactions();

            alert("고정 항목이 수정되었습니다.");
        } else {
            const newFixedItem = {
                id: Date.now() + Math.random(),
                type,
                category,
                content,
                amount,
                day
            };

            fixedItems.push(newFixedItem);

            if (!saveFixedItems()) {
                fixedItems.pop();
                return;
            }

            alert("고정 항목이 등록되었습니다.");
        }

        resetFixedForm();

        ensureFixedTransactionsForMonth(
            calendarDate.getFullYear(),
            calendarDate.getMonth()
        );

        refreshAccountScreens(selectedDate);
    });

    const listTitle = document.createElement("h4");
    listTitle.className = "fixed-list-title";
    listTitle.textContent = "📋 등록된 고정 항목";

    fixedManagementArea.appendChild(listTitle);

    const listArea = document.createElement("div");
    fixedManagementArea.appendChild(listArea);

    if (fixedItems.length === 0) {
        const empty = document.createElement("div");
        empty.className = "fixed-empty";
        empty.textContent = "아직 등록된 고정수입 또는 고정지출이 없습니다.";

        listArea.appendChild(empty);
        return;
    }

    fixedItems.forEach(item => {
        const box = document.createElement("div");
        box.className = "fixed-item";

        const info = document.createElement("div");
        info.className = "fixed-item-info";

        const name = document.createElement("div");
        name.className = "fixed-item-name";
        name.textContent = item.content;

        const meta = document.createElement("div");
        meta.className = "fixed-item-meta";
        meta.textContent =
            `${item.type === "income" ? "고정수입" : "고정지출"} · ${item.category} · 매월 ${item.day}일`;

        const amount = document.createElement("div");
        amount.className =
            `fixed-item-amount ${item.type === "income" ? "fixed-income" : "fixed-expense"}`;

        amount.textContent =
            `${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}`;

        info.appendChild(name);
        info.appendChild(meta);
        info.appendChild(amount);

        const buttons = document.createElement("div");
        buttons.className = "fixed-item-buttons";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "fixed-edit-button";
        editButton.textContent = "수정";

        editButton.addEventListener("click", function() {
            editingFixedId = item.id;

            typeSelect.value = item.type;
            updateFixedCategories(item.category);

            contentInput.value = item.content;
            amountInput.value = item.amount;
            daySelect.value = item.day;

            submitButton.textContent = "수정 완료";
            cancelButton.style.display = "block";

            fixedManagementArea.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "fixed-delete-button";
        deleteButton.textContent = "삭제";

        deleteButton.addEventListener("click", function() {
            const confirmed = confirm(
                `"${item.content}" 고정 항목을 삭제할까요?\n현재 달부터 이후의 고정 내역도 함께 삭제됩니다.\n과거 내역은 유지됩니다.`
            );

            if (!confirmed) return;

            const startYear = calendarDate.getFullYear();
            const startMonth = String(calendarDate.getMonth() + 1).padStart(2, "0");
            const startMonthKey = `${startYear}-${startMonth}`;

            const previousFixedItems = [...fixedItems];

            fixedItems = fixedItems.filter(fixedItem => fixedItem.id !== item.id);

            if (!saveFixedItems()) {
                fixedItems = previousFixedItems;
                return;
            }

            transactions = transactions.filter(transaction => {
                if (transaction.fixedItemId !== item.id) return true;

                const transactionMonth = transaction.fixedMonth ||
                    (transaction.date ? transaction.date.substring(0, 7) : "");

                return transactionMonth < startMonthKey;
            });

            saveTransactions();

            const history = loadFixedHistory();
            const historyPrefix = `${item.id}_`;

            const updatedHistory = history.filter(historyKey => {
                if (!historyKey.startsWith(historyPrefix)) return true;

                const historyMonth = historyKey.slice(historyPrefix.length);
                return historyMonth < startMonthKey;
            });

            saveFixedHistory(updatedHistory);

            if (editingFixedId === item.id) {
                resetFixedForm();
            }

            refreshAccountScreens(selectedDate);

            alert("고정 항목과 해당 월 이후의 내역이 삭제되었습니다.");
        });

        buttons.appendChild(editButton);
        buttons.appendChild(deleteButton);

        box.appendChild(info);
        box.appendChild(buttons);

        listArea.appendChild(box);
    });
}


// =========================================
// 24. 고정 항목과 거래 내역 동기화
// =========================================

function syncFixedItemFromTransaction(transaction) {
    if (!transaction.isFixed || !transaction.fixedItemId) {
        return;
    }

    const fixedItem = fixedItems.find(
        item => item.id === transaction.fixedItemId
    );

    if (!fixedItem) return;

    const previousMonth = transaction.fixedMonth ||
        transaction.date.substring(0, 7);

    const editedDay = Number(transaction.date.substring(8, 10));

    fixedItem.type = transaction.type;
    fixedItem.category = transaction.category;
    fixedItem.content = transaction.content;
    fixedItem.amount = Number(transaction.amount);
    fixedItem.day = editedDay;

    saveFixedItems();

    transactions.forEach(item => {
        if (
            item.isFixed &&
            item.fixedItemId === transaction.fixedItemId &&
            item.fixedMonth >= previousMonth
        ) {
            const [year, month] = item.fixedMonth.split("-").map(Number);

            const lastDay = new Date(year, month, 0).getDate();
            const actualDay = Math.min(editedDay, lastDay);

            item.date =
                `${item.fixedMonth}-${String(actualDay).padStart(2, "0")}`;

            item.type = transaction.type;
            item.category = transaction.category;
            item.content = transaction.content;
            item.amount = Number(transaction.amount);
            item.detail = "";
        }
    });

    saveTransactions();
}

function deleteFixedItemFromTransaction(transaction) {
    if (!transaction.isFixed || !transaction.fixedItemId) {
        return;
    }

    const fixedId = transaction.fixedItemId;
    const startMonth = transaction.fixedMonth ||
        transaction.date.substring(0, 7);

    fixedItems = fixedItems.filter(item => item.id !== fixedId);

    saveFixedItems();

    transactions = transactions.filter(item => {
        if (item.fixedItemId !== fixedId) return true;

        const itemMonth = item.fixedMonth ||
            item.date.substring(0, 7);

        return itemMonth < startMonth;
    });

    saveTransactions();

    const history = loadFixedHistory();
    const prefix = `${fixedId}_`;

    const updatedHistory = history.filter(key => {
        if (!key.startsWith(prefix)) return true;

        const historyMonth = key.substring(prefix.length);
        return historyMonth < startMonth;
    });

    saveFixedHistory(updatedHistory);

    if (editingFixedId === fixedId) {
        editingFixedId = null;
    }
}


// =========================================
// 25. 화면을 한 번에 갱신
// =========================================

function refreshAccountScreens(date = selectedDate) {
    renderCalendar();

    if (date) {
        selectedDate = date;
        showDailyDetail(date);
    } else {
        hideDailyDetail();
    }
}


// =========================================
// 26. 고정 내역 자동 생성
// =========================================

function ensureFixedTransactionsForMonth(year, monthIndex) {
    if (!currentUser) return;

    const month = String(monthIndex + 1).padStart(2, "0");
    const monthKey = `${year}-${month}`;

    const history = loadFixedHistory();

    const lastDay = new Date(
        year,
        monthIndex + 1,
        0
    ).getDate();

    let changed = false;

    fixedItems.forEach(item => {
        const historyKey = `${item.id}_${monthKey}`;

        const existingTransactions = transactions.filter(transaction => {
            return transaction.isFixed === true &&
                transaction.fixedItemId === item.id &&
                transaction.fixedMonth === monthKey;
        });

        if (existingTransactions.length > 0) {
            if (!history.includes(historyKey)) {
                history.push(historyKey);
                changed = true;
            }

            if (existingTransactions.length > 1) {
                const keepTransaction = existingTransactions[0];

                transactions = transactions.filter(transaction => {
                    if (
                        transaction.isFixed &&
                        transaction.fixedItemId === item.id &&
                        transaction.fixedMonth === monthKey
                    ) {
                        return transaction.id === keepTransaction.id;
                    }

                    return true;
                });

                changed = true;
            }

            return;
        }

        const actualDay = Math.min(Number(item.day), lastDay);

        const date =
            `${year}-${month}-${String(actualDay).padStart(2, "0")}`;

        const newTransaction = {
            id: Date.now() + Math.random(),
            date,
            type: item.type,
            category: item.category,
            content: item.content,
            detail: "",
            amount: Number(item.amount),
            isFixed: true,
            fixedItemId: item.id,
            fixedMonth: monthKey
        };

        transactions.push(newTransaction);

        if (!history.includes(historyKey)) {
            history.push(historyKey);
        }

        changed = true;
    });

    if (changed) {
        saveTransactions();
        saveFixedHistory(history);
    }
}


// =========================================
// 27. 월간 전체 상세 내역 표시
// =========================================

function renderMonthlyDetail(monthlyTransactions, year, monthIndex) {
    if (!currentUser) return;

    monthlyDetailArea.innerHTML = "";

    const title = document.createElement("h3");
    title.className = "monthly-detail-title";
    title.textContent =
        `📋 ${year}년 ${monthIndex + 1}월 전체 상세 내역`;

    const description = document.createElement("p");
    description.className = "monthly-detail-description";
    description.textContent =
        "이번 달에 등록된 일반 수입·지출과 고정 수입·지출을 모두 확인할 수 있습니다.";

    monthlyDetailArea.appendChild(title);
    monthlyDetailArea.appendChild(description);

    // 오래된 날짜부터 최신 날짜 순서로 정렬
    const sortedTransactions = [...monthlyTransactions].sort((a, b) => {
        const dateCompare = a.date.localeCompare(b.date);

        if (dateCompare !== 0) {
            return dateCompare;
        }

        return Number(a.id) - Number(b.id);
    });

    const totals = calculateTotals(sortedTransactions);

    const fixedIncome = sortedTransactions
        .filter(item => item.isFixed && item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const fixedExpense = sortedTransactions
        .filter(item => item.isFixed && item.type === "expense")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const count = document.createElement("div");
    count.className = "monthly-detail-count";

    count.textContent =
        `전체 ${sortedTransactions.length}건 · ` +
        `수입 ${formatMoney(totals.income)} · ` +
        `지출 ${formatMoney(totals.expense)} · ` +
        `고정수입 ${formatMoney(fixedIncome)} · ` +
        `고정지출 ${formatMoney(fixedExpense)}`;

    monthlyDetailArea.appendChild(count);
	// 잔액이 마이너스일 때 경고 메시지 표시
		if (totals.balance < 0) {
		const warning = document.createElement("div");

			warning.className = "monthly-detail-warning";
			warning.textContent = "⚠️ 지출이 수입보다 많아요";

			warning.style.color = "#d93025";
			warning.style.fontWeight = "bold";
			warning.style.fontSize = "16px";
			warning.style.margin = "12px 0";
			warning.style.padding = "12px";
			warning.style.backgroundColor = "#fff1f0";
			warning.style.borderRadius = "8px";

			monthlyDetailArea.appendChild(warning);
			}


    if (sortedTransactions.length === 0) {
        const empty = document.createElement("div");
        empty.className = "monthly-detail-empty";
        empty.textContent = "이번 달에는 아직 등록된 내역이 없습니다.";

        monthlyDetailArea.appendChild(empty);

        // 월간 전체 삭제 버튼
        const deleteAllButton = createBulkDeleteButton(
            sortedTransactions,
            `${year}년 ${monthIndex + 1}월`,
            null
        );

        monthlyDetailArea.appendChild(deleteAllButton);

        return;
    }

    let previousDate = "";
    let currentDateList = null;

    sortedTransactions.forEach(transaction => {
        if (previousDate !== transaction.date) {
            const dateTitle = document.createElement("div");
            dateTitle.className = "monthly-detail-date";
            dateTitle.textContent = formatDate(transaction.date);

            monthlyDetailArea.appendChild(dateTitle);

            currentDateList = document.createElement("div");
            currentDateList.className = "monthly-detail-list";

            monthlyDetailArea.appendChild(currentDateList);

            previousDate = transaction.date;
        }

        const itemCard = createTransactionCard(transaction);
        currentDateList.appendChild(itemCard);
    });

    // 월간 전체 삭제 버튼
    const deleteAllButton = createBulkDeleteButton(
        sortedTransactions,
        `${year}년 ${monthIndex + 1}월`,
        null
    );

    monthlyDetailArea.appendChild(deleteAllButton);
}

    // 월간 전체 삭제 버튼
    const deleteAllButton = createBulkDeleteButton(
        sortedTransactions,
        `${year}년 ${monthIndex + 1}월`,
        null
		);

		monthlyDetailArea.appendChild(deleteAllButton);


// =========================================
// 28. 기존 로그인 및 화면 기능 연결
// =========================================

// 로그인할 때 고정 항목도 함께 불러오기
const originalLoadTransactionsForFixed = loadTransactions;

loadTransactions = function() {
    originalLoadTransactionsForFixed();
    loadFixedItems();
};

// 달력에서 월을 변경할 때 고정 내역 확인
const originalRenderCalendarForFixed = renderCalendar;

renderCalendar = function() {
    if (currentUser) {
        ensureFixedTransactionsForMonth(
            calendarDate.getFullYear(),
            calendarDate.getMonth()
        );
    }

    originalRenderCalendarForFixed();
};

// 월별 합계와 통계가 갱신될 때 고정 항목 및 월간 내역 갱신
const originalRenderOverallTotalsForFixed = renderOverallTotals;

renderOverallTotals = function() {
    if (!currentUser) return;

    originalRenderOverallTotalsForFixed();

    const year = calendarDate.getFullYear();
    const monthIndex = calendarDate.getMonth();
    const monthKey =
        `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

    const monthlyTransactions = transactions.filter(item => {
        return item.date &&
            item.date.substring(0, 7) === monthKey;
    });

    renderFixedManagement();

    // 새로 추가한 월간 전체 상세 내역
    renderMonthlyDetail(monthlyTransactions, year, monthIndex);
};


// =========================================
// 29. 처음 실행
// =========================================

loginSection.style.display = "block";
appContent.style.display = "none";

loginIdInput.focus();
